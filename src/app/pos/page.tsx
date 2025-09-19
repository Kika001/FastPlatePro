"use client"

import React, { useState, useEffect } from "react";
import { Product} from "@/types/product";
import { OrderItem } from "@/types/orderItem";
import { list as listProduct } from "@/services/productService";
import { create as createOrder} from "@/services/orderService";
import { bulkCreate as bulkCreateOrderItem } from "@/services/orderItemService";
import { Button } from "@/components/ui/button"; 
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { createPageUrl } from "@/utils/createPageUrl";
import { Barcode, Camera, LayoutDashboard, Search } from "lucide-react";

import ProductGrid from "@/components/pos/ProductGrid";
import CartSidebar from "@/components/pos/CartSidebar";
import PaymentModal from "@/components/pos/PaymentModal";

interface CartItem extends Product {
  quantity: number;
  total: number;
}

export default function POSPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showPayment, setShowPayment] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [barcodeQuery, setBarcodeQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter(); // New hook for navigation

  const categories = [
    { id: "all", name: "Tout", color: "bg-slate-100 text-slate-700" },
    { id: "1", name: "Burgers", color: "bg-red-100 text-red-700" },
    { id: "2", name: "Frites", color: "bg-yellow-100 text-yellow-700" },
    { id: "3", name: "Boissons", color: "bg-blue-100 text-blue-700" },
    { id: "4", name: "Desserts", color: "bg-pink-100 text-pink-700" },
    { id: "5", name: "Menus", color: "bg-purple-100 text-purple-700" }
  ];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    const productList = await listProduct();
    setProducts(productList.filter(p => p.is_available_for_sale));
    setIsLoading(false);
  };

  const handleBarcodeScan = async () => {
    if (!barcodeQuery) return;
    const foundProduct = products.find(p => p.barcode  === barcodeQuery);
    if (foundProduct) {
      addToCart(foundProduct);
      setBarcodeQuery(""); // Clear input after adding
    } else {
      // Gérer le cas où le produit n'est pas trouvé (ex: afficher une alerte)
      console.log(`Produit non trouvé avec le code-barres: ${barcodeQuery}`);
      // Potentially add a toast or alert here for the user
    }
  };

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.sale_price }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1, total: product.sale_price }];
    });
  };

  const updateCartQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map(item =>
        item.id === productId
 ? { ...item, quantity: newQuantity, total: newQuantity * item.sale_price }
          : item
      )
    );
  };
 
  const removeFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.total, 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category_id === parseInt(selectedCategory);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePayment = async (paymentMethod: string, customerName: string) => {
    try {
      // Créer la commande
      const order = await createOrder({
        location_id: 1, // Hardcoded for now
        user_id: "current-user", // This should come from session
        total_amount: getCartTotal(),
        payment_method: paymentMethod as "cash" | "card" | "mobile_payment" | "other",
        transaction_time: new Date(),
        created_at: new Date(),
        customer_name: customerName,
        status: 'pending' // Default status
      });

      // Créer les items de commande en vrac
      const orderItemsData: Omit<OrderItem, "id">[] = cart.map((item) => ({
        transaction_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price_per_unit: item.sale_price,
      }));
      
      await bulkCreateOrderItem(orderItemsData);


      clearCart();
      setShowPayment(false);
      
      // Naviguer vers la page de reçu pour l'impression using router.push
      router.push(createPageUrl(`receipt?orderId=${order.id}`));
      
    } catch (error) {
      console.error("Erreur lors du paiement:", error);
      // Handle error, e.g., show an error message to the user
    }
  };

  return (
    <div className="h-screen bg-slate-50 flex">
      {/* Zone principale POS - prend maintenant toute la largeur disponible */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header avec bouton retour vers Dashboard */}
        <div className="bg-white border-b border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="outline" 
                onClick={() => router.push(createPageUrl("dashboard"))}
                className="flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Button>
              <h1 className="text-2xl font-bold text-slate-800 hidden md:block">Point de Vente</h1>
            </div>
            
            <div className="flex items-center gap-2 flex-1 max-w-2xl">
              <div className="relative flex-1 max-w-xs">
                <Barcode className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Scanner un code-barres..."
                  value={barcodeQuery}
                  onChange={(e) => setBarcodeQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleBarcodeScan()}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Camera className="w-5 h-5" />
              </Button>
            <div className="relative flex-1 max-w-xs">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Rechercher un produit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Catégories */}
        <div className="bg-white border-b border-slate-200 p-4">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`whitespace-nowrap ${
                  selectedCategory === category.id
                    ? "bg-orange-500 hover:bg-orange-600"
                    : ""
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Grille des produits */}
        <div className="flex-1 p-4 overflow-auto">
          <ProductGrid 
            products={filteredProducts}
            onAddToCart={addToCart}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Panier latéral */}
      <CartSidebar
        cart={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        total={getCartTotal()}
        itemCount={getCartItemCount()}
        onCheckout={() => setShowPayment(true)}
      />

      {/* Modal de paiement */}
      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        onPayment={handlePayment}
        total={getCartTotal()}
      cart={cart}
      />
    </div>
  );
}