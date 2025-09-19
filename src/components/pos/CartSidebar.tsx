import React from "react";
import { Product } from "@/types/product";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, Trash2, ShoppingCart, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";

type CartItem = Product & { quantity: number; total: number };

interface CartSidebarProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  total: number;
  itemCount: number;
  onCheckout: () => void;
}

export default function CartSidebar({ 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart, 
  total, 
  itemCount,
  onCheckout 
}: CartSidebarProps) {
  return (
    <div className="w-80 bg-white border-l border-slate-200 shadow-lg flex flex-col">
      {/* Header du panier */}
      <CardHeader className="border-b border-slate-100 py-4">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-orange-600" />
            <span className="text-slate-800">Panier</span>
          </div>
          <Badge variant="secondary" className="bg-orange-100 text-orange-700">
            {itemCount} articles
          </Badge>
        </CardTitle>
      </CardHeader>

      {/* Articles du panier */}
      <ScrollArea className="flex-1">
        <CardContent className="p-4">
          <AnimatePresence>
            {cart.length === 0 ? (
              <motion.div
                
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                
                className="text-center py-8"
              >
                <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">Votre panier est vide</p>
              </motion.div>
            ) : (
              <div className="space-y-3">
                {cart.map((item: CartItem) => (
                  <motion.div
                    key={item.id}
                    
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    
                    className="bg-slate-50 rounded-lg p-3 border border-slate-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-slate-800 text-sm line-clamp-2 flex-1">
                        {item.name}
                      </h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveItem(item.id)}
                        className="w-6 h-6 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center font-medium text-sm">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-slate-800">
                          {item.total.toFixed(2)} MAD
                        </div>
                        <div className="text-xs text-slate-500">
                          {item.sale_price.toFixed(2)} MAD × {item.quantity}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </CardContent>
      </ScrollArea>

      {/* Footer avec total et bouton paiement */}
      {cart.length > 0 && (
        <div className="border-t border-slate-200 p-4">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600">Sous-total:</span>
              <span className="font-semibold">{total.toFixed(2)} MAD</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-slate-800">
              <span>Total:</span>
              <span>{total.toFixed(2)} MAD</span>
            </div>
          </div>

          <div className="space-y-2">
            <Button
              onClick={onCheckout}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 h-auto"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Procéder au paiement
            </Button>
            <Button
              variant="outline"
              onClick={onClearCart}
              className="w-full text-red-600 border-red-200 hover:bg-red-50"
            >
              Vider le panier
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}