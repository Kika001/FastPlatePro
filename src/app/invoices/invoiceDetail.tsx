"use client"

import React, { useState, useEffect } from "react";
import { Order } from "@/types/order";
import { OrderItem } from "@/types/orderItem";
import { Product } from "@/types/product";
import { get as getOrder } from "@/services/orderService";
import { list as listOrderItem } from "@/services/orderItemService";
import { list as listProduct } from "@/services/productService";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Printer, ChefHat } from "lucide-react";
import { format } from "date-fns";

export default function InvoiceDetailPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchOrderDetails = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get("orderId");

      if (orderId) {
        setIsLoading(true);
        try {
          const [orderData, allItems, allProducts] = await Promise.all([
            getOrder(orderId),
            listOrderItem(),
            listProduct()
          ]);
          setOrder(orderData);
          setOrderItems(allItems.filter(item => item.transaction_id === parseInt(orderId)));
          setProducts(allProducts);
        } catch (error) {
          console.error("Erreur chargement facture:", error);
        }
        setIsLoading(false);
      }
    }; 
    fetchOrderDetails();
  }, [router]);

  const getProductName = (productId: string) => {
    const product = products.find(p => p.id === parseInt(productId));
    return product ? product.name : "Produit inconnu";
  };

  if (isLoading) return <p className="p-6 text-center">Chargement de la facture...</p>;
  if (!order) return <p className="p-6 text-center text-red-500">Facture non trouvée.</p>;
  
  return (
    <div className="bg-slate-100 min-h-screen py-12 px-4 print:bg-white print:py-0">
        <style>{`
            @media print {
              body * {
                visibility: hidden;
              }
              #printable, #printable * {
                visibility: visible;
              }
              #printable {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
              }
              .no-print {
                  display: none;
              }
            }
        `}</style>
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-end mb-4 no-print">
            <Button onClick={() => window.print()}>
                <Printer className="w-4 h-4 mr-2" />
                Imprimer / PDF
            </Button>
        </div>
        <Card id="printable" className="p-8">
            <CardContent>
                {/* En-tête de la facture */}
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                           <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                                <ChefHat className="w-5 h-5 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold">FastFood Pro</h1>
                        </div>
                        <p className="text-sm text-slate-500">123 Rue de la Gastronomie, 75000 Paris</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-xl font-semibold text-slate-700">FACTURE</h2>
                        <p className="font-mono text-sm">{order.order_number}</p>
                    </div>
                </div>

                 {/* Infos client et date */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div>
                        <p className="text-sm text-slate-500">Facturé à :</p>
                        <p className="font-semibold">{order.customer_name || 'Client au comptoir'}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-500">Date de facturation :</p>
                        <p className="font-semibold">{format(new Date(order.created_date || 0), 'dd MMMM yyyy')}</p>
                    </div>
                </div>

                 {/* Tableau des items */}
                <table className="w-full mb-8">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-2 font-semibold">Description</th>
                            <th className="text-center py-2 font-semibold">Qté</th>
                            <th className="text-right py-2 font-semibold">Prix Unitaire</th>
                            <th className="text-right py-2 font-semibold">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                       {orderItems.map(item => (
                           <tr key={item.id} className="border-b border-slate-100">
                               <td className="py-3">{getProductName(item.product_id.toString())}</td>
                               <td className="py-3 text-center">{item.quantity}</td>
                               <td className="py-3 text-right">{(item.price_per_unit).toFixed(2)} MAD</td>
                               <td className="py-3 text-right font-medium">{(item.price_per_unit * item.quantity).toFixed(2)} MAD</td>
                           </tr>
                       ))}
                    </tbody>
                </table>
                
                {/* Total */}
                <div className="flex justify-end">
                    <div className="w-64">
                        <div className="flex justify-between mb-2">
                            <span className="text-slate-600">Sous-total</span>
                            <span>{order.total_amount.toFixed(2)} MAD</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-slate-600">TVA (0%)</span>
                            <span>0.00 MAD</span>
                        </div>
                        <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>{order.total_amount.toFixed(2)} MAD</span>
                        </div>
                    </div>
                </div>

                 {/* Footer */}
                 <div className="mt-12 text-center text-sm text-slate-500 border-t pt-4">
                     <p>Merci pour votre confiance !</p>
                     <p>FastFood Pro - contact@fastfoodpro.com</p>
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}