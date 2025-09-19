"use client"

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Banknote, Smartphone, X, Check } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Product } from "@/types/product";

interface CartItem extends Product {
  quantity: number;
  total: number;
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPayment: (paymentMethod: string, customerName: string) => Promise<void>;
  total: number;
  cart: CartItem[];
}

export default function PaymentModal({ isOpen, onClose, onPayment, total, cart }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [customerName, setCustomerName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: "card",
      name: "Carte bancaire",
      icon: CreditCard,
      color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
      id: "cash",
      name: "Espèces",
      icon: Banknote,
      color: "bg-green-100 text-green-700 border-green-200"
    },
    {
      id: "mobile",
      name: "Paiement mobile",
      icon: Smartphone,
      color: "bg-purple-100 text-purple-700 border-purple-200"
    }
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await onPayment(selectedMethod, customerName);
      // Reset form
      setCustomerName("");
      setSelectedMethod("card");
    } catch (error) {
      console.error("Erreur paiement:", error);
    }
    setIsProcessing(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            Finaliser la commande
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Résumé de la commande */}
          <div className="bg-slate-50 rounded-lg p-4">
            <h3 className="font-semibold text-slate-800 mb-3">Résumé</h3>
            <ScrollArea className="max-h-32 mb-3">
              <div className="space-y-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.quantity}× {item.name}</span>
                    <span className="font-medium">{item.total.toFixed(2)} MAD</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="text-green-600">{total.toFixed(2)} MAD</span>
            </div>
          </div>

          {/* Nom du client */}
          <div className="space-y-2">
            <Label htmlFor="customer">Nom du client (optionnel)</Label>
            <Input
              id="customer"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Nom du client..."
            />
          </div>

          {/* Méthodes de paiement */}
          <div className="space-y-3">
            <Label>Méthode de paiement</Label>
            <div className="grid gap-2">
              {paymentMethods.map((method) => (
                <Button
                  key={method.id}
                  variant={selectedMethod === method.id ? "default" : "outline"}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`justify-start gap-3 h-12 ${
                    selectedMethod === method.id 
                      ? "bg-green-600 hover:bg-green-700" 
                      : ""
                  }`}
                >
                  <method.icon className="w-5 h-5" />
                  {method.name}
                  {selectedMethod === method.id && (
                    <Check className="w-4 h-4 ml-auto" />
                  )}
                </Button>
              ))}
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isProcessing}
            >
              <X className="w-4 h-4 mr-2" />
              Annuler
            </Button>
            <Button
              onClick={handlePayment}
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={isProcessing}
            >
              {isProcessing ? (
                "Traitement..."
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Confirmer
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
