"use client"

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

import { Product } from "@/types/product";

interface ProductDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Partial<Product>) => void;
  product: Product | null;
}

export default function ProductDialog({ isOpen, onClose, onSave, product }: ProductDialogProps) {
  const [formData, setFormData] = useState<Partial<Product>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        sale_price: product.sale_price || 0,
        category_id: product.category_id || null,
        description: product.description || "",
        image_url: product.image_url || "",
        is_available_for_sale: product.is_available_for_sale || true,
        barcode: product.barcode || ""
      });
    } else {
      setFormData({
        name: "",
        sale_price: 0,
        category_id: null,
        description: "",
        image_url: "",
        is_available_for_sale: true,
        barcode: ""
      });
    }
  }, [product, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id as keyof Partial<Product>]: value }));
  };

  const handleSelectChange = (id: "category_id", value: string) => {
    setFormData(prev => ({ ...prev, [id]: parseInt(value) }));
  };

  const handleSwitchChange = (id: "is_available_for_sale", checked: boolean) => {
    setFormData(prev => ({ ...prev, [id]: checked }));
  };

  const handleSave = () => {
    const dataToSave: Partial<Product> = {
      ...formData,
      sale_price: parseFloat(formData.sale_price?.toString() || '0'),
      category_id: formData.category_id || null,
      is_available_for_sale: formData.is_available_for_sale || false,
    };
    onSave(dataToSave);
  };
  
  const categories = [
    { id: 1, name: "burgers" },
    { id: 2, name: "fries" },
    { id: 3, name: "drinks" },
    { id: 4, name: "desserts" },
    { id: 5, name: "sauces" },
    { id: 6, name: "menu" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{product ? "Modifier le produit" : "Ajouter un produit"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nom</Label>
            <Input id="name" value={formData.name || ''} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="sale_price" className="text-right">Prix</Label>
            <Input id="sale_price" type="number" value={formData.sale_price || 0} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category_id" className="text-right">Catégorie</Label>
            <Select value={formData.category_id?.toString() || ''} onValueChange={(value) => handleSelectChange("category_id", value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Choisir une catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => <SelectItem key={cat.id} value={cat.id.toString()}>{cat.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">Description</Label>
            <Textarea id="description" value={formData.description || ''} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="image_url" className="text-right">URL Image</Label>
            <Input id="image_url" value={formData.image_url || ''} onChange={handleChange} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="is_available_for_sale" className="text-right">Disponible</Label>
            <Switch id="is_available_for_sale" checked={formData.is_available_for_sale} onCheckedChange={(checked) => handleSwitchChange("is_available_for_sale", checked)} />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Annuler</Button>
          </DialogClose>
          <Button type="submit" onClick={handleSave}>Sauvegarder</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}