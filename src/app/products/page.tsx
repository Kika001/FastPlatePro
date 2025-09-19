"use client"

import React, { useState, useEffect } from "react";
import { Product } from "@/types/product";
import { list as listProduct, create as createProduct, update as updateProduct, del as deleteProduct } from "@/services/productService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search } from "lucide-react";

import ProductTable from "@/components/products/ProductTable";
import ProductDialog from "@/components/products/ProductDialog";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const productList = await listProduct();
      setProducts(productList);
    } catch (error) {
      console.error("Erreur chargement produits:", error);
    }
    setIsLoading(false);
  };

  const handleOpenDialog = (product: Product | null = null) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setSelectedProduct(null);
    setIsDialogOpen(false);
  };

  const handleSaveProduct = async (productData: Partial<Product>) => {
    try {
      if (selectedProduct && selectedProduct.id) {
        // Update existing product
        // Merge with selectedProduct to ensure all required fields are present
        const updatedProduct: Omit<Product, "id"> = {
          name: productData.name || selectedProduct.name,
          sale_price: productData.sale_price || selectedProduct.sale_price,
          is_available_for_sale: productData.is_available_for_sale ?? selectedProduct.is_available_for_sale,
          category_id: productData.category_id ?? selectedProduct.category_id,
          description: productData.description ?? selectedProduct.description,
          image_url: productData.image_url ?? selectedProduct.image_url,
          barcode: productData.barcode ?? selectedProduct.barcode,
        };
        await updateProduct(selectedProduct.id.toString(), updatedProduct);
      } else {
        // Create new product
        // Ensure all required fields for Omit<Product, "id"> are present
        const newProduct: Omit<Product, "id"> = {
          name: productData.name || '', // Must be provided by dialog
          sale_price: productData.sale_price || 0, // Must be provided by dialog
          is_available_for_sale: productData.is_available_for_sale ?? true, // Must be provided by dialog
          category_id: productData.category_id ?? null,
          description: productData.description ?? undefined,
          image_url: productData.image_url ?? undefined,
          barcode: productData.barcode ?? undefined,
        };
        await createProduct(newProduct);
      }
      loadProducts();
      handleCloseDialog();
    } catch (error) {
      console.error("Erreur sauvegarde produit:", error);
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    try {
      await deleteProduct(productId);
      loadProducts();
    } catch (error) {
      console.error("Erreur suppression produit:", error);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Gestion des Produits</h1>
            <p className="text-slate-600 mt-1">Ajoutez, modifiez et gérez votre menu.</p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="bg-orange-500 hover:bg-orange-600">
            <PlusCircle className="w-4 h-4 mr-2" />
            Ajouter un produit
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Rechercher par nom..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <ProductTable
              products={filteredProducts}
              onEdit={handleOpenDialog}
              onDelete={handleDeleteProduct}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        <ProductDialog
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSave={handleSaveProduct}
          product={selectedProduct}
        />
      </div>
    </div>
  );
}