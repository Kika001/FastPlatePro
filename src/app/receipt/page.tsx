"use client"

import React, { useEffect, useState } from "react";
import { Product} from "@/types/product";
import { Order } from "@/types/order";
import { OrderItem } from "@/types/orderItem";
import { list as listOrder } from "@/services/orderService";
import { list as listOrderItem } from "@/services/orderItemService";
import { list as listProduct} from "@/services/productService";
//import { order } from "@/types/order";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Printer, ArrowLeft, ChefHat } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { createPageUrl } from "@/utils/createPageUrl";

export default function ReceiptPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [products, setProducts] = useState<{ [key: number]: Product }>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrderData = async () => {
      // Récupérer l'orderId depuis l'URL
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get('orderId');
      
      if (!orderId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        // Charger la commande
        const ordersList = await listOrder();
        const orderData = ordersList.find(o => o.id === parseInt(orderId));
        
        if (!orderData) {
          setIsLoading(false);
          return;
        }
        
        setOrder(orderData);

        // Charger les items de commande
        const itemsList = await listOrderItem();
        const itemsData = itemsList.filter(item => item.transaction_id === parseInt(orderId));
        setOrderItems(itemsData);

        // Charger tous les produits pour avoir les noms
        const allProducts: Product[] = await listProduct();
        const productsMap = allProducts.reduce((acc, p) => {
          acc[p.id] = p;
          return acc;
        }, {} as { [key: number]: Product });
        setProducts(productsMap);
      } catch (error) {
        console.error("Erreur chargement reçu:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrderData();
  }, []);

  if (isLoading) {
    return (
      <div className="p-8 flex justify-center">
        <Skeleton className="h-96 w-full max-w-xs" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center p-8">
        <h2 className="text-xl font-bold mb-4">Commande non trouvée</h2>
        <Button asChild>
          <Link href={createPageUrl("POS")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au POS
          </Link>
        </Button>
      </div>
    );
  }
  
  const getItemName = (productId: number) => {
    return products[productId]?.name || "Produit inconnu";
  };

  return (
    <div className="bg-slate-100 min-h-screen p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl flex justify-between items-center mb-4 print:hidden">
        <Button asChild variant="outline">
          <Link href={createPageUrl("POS")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au POS
          </Link>
        </Button>
        <Button onClick={() => window.print()}>
          <Printer className="w-4 h-4 mr-2" />
          Imprimer
        </Button>
      </div>
      
      {/* Reçu - optimisé pour l'impression thermique */}
      <div className="bg-white p-6 w-full max-w-xs shadow-lg font-mono text-sm text-black print-container">
        {/* Header du restaurant */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <ChefHat className="w-12 h-12 text-slate-800" />
          </div>
          <h1 className="text-xl font-bold">FastFood Pro</h1>
          <p>123 Rue du Burger</p>
          <p>75000 Paris</p>
          <p>Tél: 01.23.45.67.89</p>
        </div>

        {/* Informations de la commande */}
        <div className="mb-4 space-y-1">
          <p><strong>N° Commande:</strong> {order.order_number}</p>
          <p><strong>Date:</strong> {format(new Date(order.created_date || 0), "dd/MM/yyyy HH:mm")}</p>
          <p><strong>Caissier:</strong> Caisse 1</p>
          <p><strong>Client:</strong> {order.customer_name || "Client"}</p>
          
        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-b border-dashed border-black py-2 my-4">
          <div className="flex justify-between font-bold mb-2">
            <span>QTE ARTICLE</span>
            <span>TOTAL</span>
          </div>
          
          {/* Items de la commande */}
          {orderItems.map((item, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between">
                <div className="flex-1 pr-2">
                  <p className="font-medium">{item.quantity} x {getItemName(item.product_id)}</p>
                  <p className="text-xs ml-4 text-slate-600">@ {item.price_per_unit.toFixed(2)} MAD</p>
                </div>
                <span className="w-16 text-right font-medium">{(item.quantity * item.price_per_unit).toFixed(2)} MAD</span>
              </div>
            </div>
          ))}
        </div>

        {/* Totaux */}
        <div className="space-y-1 mb-4">
          <div className="flex justify-between">
            <span>SOUS-TOTAL</span>
            <span>{order.total_amount.toFixed(2)} MAD</span>
          </div>
          {/* Exemple de TVA */}
          <div className="flex justify-between">
            <span>TVA (20%)</span>
            <span>{(order.total_amount * 0.2).toFixed(2)} MAD</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-dashed pt-2 mt-2">
            <span>TOTAL À PAYER</span>
            <span>{order.total_amount.toFixed(2)} MAD</span>
          </div>
        </div>
        
        {/* Paiement */}
        <div className="border-t border-dashed border-black pt-2 mt-4">
          <div className="flex justify-between">
            <span>Paiement:</span>
            <span className="capitalize">
              {order.payment_method === 'card' ? 'Carte' : 
               order.payment_method === 'cash' ? 'Espèces' : 
               'Mobile'}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-4 border-t border-dashed border-black">
          <p className="font-bold text-base">Merci de votre visite !</p>
          <p className="mt-2">À bientôt chez FastFood Pro</p>
          <p className="mt-4 text-xs">Service: {order.preparation_time || 0}min</p>
        </div>
      </div>

      {/* Style pour l'impression */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-container, .print-container * {
            visibility: visible;
          }
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 80mm;
            font-size: 12px;
          }
          @page {
            size: 80mm auto;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
