"use client"

import React, { useState, useEffect } from "react";
import { Order } from "@/types/order";
import { Ingredient } from "@/types/ingredient";
import { list as listOrder } from "@/services/orderService";
import { list as listIngredient } from "@/services/ingredientService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { UtensilsCrossed, AlertTriangle, Clock } from "lucide-react";

const statusColors: { [key: string]: string } = {
  pending: "bg-yellow-100 text-yellow-800",
  preparing: "bg-blue-100 text-blue-800",
};

export default function ChefDashboard() {
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [lowStockItems, setLowStockItems] = useState<Ingredient[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadChefData = async () => {
      setIsLoading(true);
      try {
        const [ordersData, ingredientsData] = await Promise.all([
          listOrder(),
          listIngredient(),
        ]);
        
        setActiveOrders(
          ordersData.filter(o => o.status === 'pending' || o.status === 'preparing')
        );
        
        setLowStockItems(
          ingredientsData.filter(i => i.quantity && i.low_stock_threshold && i.quantity <= i.low_stock_threshold)
        );
      } catch (error) {
        console.error("Erreur chargement dashboard chef:", error);
      }
      setIsLoading(false);
    };

    loadChefData();
    const interval = setInterval(loadChefData, 30000); // Rafraîchit toutes les 30 secondes
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Tableau de Bord Cuisine</h1>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Commandes à préparer */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UtensilsCrossed className="w-5 h-5 text-orange-600" />
                  Commandes à Préparer ({activeOrders.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[70vh] overflow-y-auto">
                {isLoading ? <p>Chargement...</p> : activeOrders.length > 0 ? (
                  activeOrders.map(order => (
                    <div key={order.id} className="border rounded-lg p-4 bg-white">
                       <div className="flex justify-between items-start mb-2"> 
                          <h3 className="font-semibold text-slate-800 font-mono">{order.order_number}</h3>
                          <Badge className={statusColors[order.status || '']}>
                            {order.status === 'pending' ? 'Nouveau' : 'En cours'}
                          </Badge>
                       </div>
                       <div className="flex items-center gap-2 text-sm text-slate-500">
                         <Clock className="w-4 h-4" />
                         <span>{format(new Date(order.created_date), "HH:mm:ss")}</span>
                       </div>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-center py-8">Aucune commande active.</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Alertes de stock */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Alertes de Stock ({lowStockItems.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {isLoading ? <p>Chargement...</p> : lowStockItems.length > 0 ? (
                  lowStockItems.map(item => (
                    <div key={item.id} className="border-l-4 border-red-500 bg-red-50 p-3 rounded">
                      <p className="font-semibold text-red-800">{item.name}</p>
                      <p className="text-sm text-red-700">
                        Stock: {item.quantity} {item.unit} (Seuil: {item.low_stock_threshold} {item.unit})
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-center py-8">Aucune alerte de stock.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}