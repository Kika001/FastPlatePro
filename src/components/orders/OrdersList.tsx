import React from "react";
import { Order, OrderStatus } from "@/types/order";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Clock, User, CreditCard } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

const statusColors: { [key in OrderStatus]: string } = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  preparing: "bg-blue-100 text-blue-800 border-blue-200", 
  ready: "bg-green-100 text-green-800 border-green-200",
  completed: "bg-gray-100 text-gray-800 border-gray-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
  draft: "bg-gray-100 text-gray-800 border-gray-200",
  ordered: "bg-blue-100 text-blue-800 border-blue-200",
  received: "bg-green-100 text-green-800 border-green-200"
};

const statusLabels: { [key in OrderStatus]: string } = {
  pending: "En attente",
  preparing: "Préparation",
  ready: "Prêt", 
  completed: "Terminé",
  cancelled: "Annulé",
  draft: "Brouillon",
  ordered: "Commandé",
  received: "Reçu"
};

interface OrdersListProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onUpdateStatus: (orderId: number, newStatus: string) => void;
  isLoading: boolean;
  selectedOrderId: number | null;
}

export default function OrdersList({ 
  orders, 
  onSelectOrder, 
  onUpdateStatus, 
  isLoading,
  selectedOrderId 
}: OrdersListProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Liste des commandes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(8).fill(0).map((_, i: number) => (
              <div key={i} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border border-slate-200">
      <CardHeader>
        <CardTitle className="text-slate-800">
          Liste des commandes ({orders.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          {orders.map((order: Order) => (
            <motion.div
              key={order.id}
              
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              
              className={`border rounded-lg p-4 transition-all cursor-pointer hover:shadow-md ${
                selectedOrderId === order.id 
                  ? 'border-orange-300 bg-orange-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => onSelectOrder(order)}
            >
              {/* Header de la commande */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800 font-mono">
                    {order.order_number}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {format(new Date(order.created_date || 0), "dd/MM/yyyy à HH:mm")}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge 
                    className={`${statusColors[order.status || 'pending']} border`}
                    variant="secondary"
                  >
                    {statusLabels[order.status || 'pending']}
                  </Badge>
                  <span className="font-bold text-slate-800">
                    {order.total_amount.toFixed(2)}€
                  </span>
                </div>
              </div>

              {/* Informations complémentaires */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">
                    {order.customer_name || "Client"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600 capitalize">
                    {order.payment_method === 'card' ? 'Carte' : 
                     order.payment_method === 'cash' ? 'Espèces' : 'Mobile'}
                  </span>
                </div>
                {order.preparation_time && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">
                      {order.preparation_time}min
                    </span>
                  </div>
                )}
              </div>

              {/* Actions rapides */}
              {['pending', 'preparing', 'ready'].includes(order.status) && (
                <div className="mt-3 pt-3 border-t border-slate-200">
                  <div className="flex gap-2">
                    {order.status === 'pending' && (
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdateStatus(order.id, 'preparing');
                        }}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Commencer
                      </Button>
                    )}
                    {order.status === 'preparing' && (
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdateStatus(order.id, 'ready');
                        }}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Marquer prêt
                      </Button>
                    )}
                    {order.status === 'ready' && (
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdateStatus(order.id, 'completed');
                        }}
                        className="bg-gray-600 hover:bg-gray-700"
                      >
                        Terminer
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}

          {orders.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Aucune commande trouvée</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}