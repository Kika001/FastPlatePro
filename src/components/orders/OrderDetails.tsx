import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Order, OrderStatus } from "@/types/order";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { ShoppingBag, User, CreditCard, Clock, Printer} from "lucide-react";
// Define statusColors and statusLabels outside the component or ensure they are memoized if inside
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
  preparing: "En préparation",
  ready: "Prêt",
  completed: "Terminé", 
  cancelled: "Annulé",
  draft: "Brouillon",
  ordered: "Commandé",
  received: "Reçu"
};



interface OrderDetailsProps {
  order: Order | null;
}
export default function OrderDetails({ order }: OrderDetailsProps) {
  if (!order) {
    return (
      <Card className="shadow-sm border border-slate-200">
        <CardContent className="p-8 text-center">
          <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">
            Sélectionnez une commande pour voir les détails
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border border-slate-200">
      <CardHeader className="border-b border-slate-100">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-slate-800 font-mono">
              {order.order_number}
            </CardTitle>
            <p className="text-sm text-slate-500 mt-1">
              {format(order.created_date ? new Date(order.created_date) : new Date(0), "dd/MM/yyyy à HH:mm")}
            </p>
          </div>
          <Badge
            className={`${statusColors[order.status] || statusColors.pending} border`}
            variant="secondary"
          >
            {statusLabels[order.status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Informations client et commande */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-slate-400" />
            <div>
              <p className="font-medium text-slate-800">
                {order.customer_name || "Client"}
              </p>
              <p className="text-sm text-slate-500">Client</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-slate-400" />
            <div>
              <p className="font-medium text-slate-800 capitalize">
                {order.payment_method === 'card' ? 'Carte bancaire' : 
                 order.payment_method === 'cash' ? 'Espèces' : 
                 'Paiement mobile'}
              </p>
              <p className="text-sm text-slate-500">Mode de paiement</p>
            </div>
          </div>

          {/* Removed order.order_type block */}

          {order.preparation_time && (
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-slate-400" />
              <div>
                <p className="font-medium text-slate-800">
                  {order.preparation_time} minutes
                </p>
                <p className="text-sm text-slate-500">Temps de préparation</p>
              </div>
            </div>
          )}
        </div>

        {/* Notes spéciales */}
        {order.notes && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6">
            <h4 className="font-medium text-amber-800 mb-1">Notes spéciales:</h4>
            <p className="text-sm text-amber-700">{order.notes}</p>
          </div>
        )}

        {/* Articles - Simulation car pas de jointure avec OrderItem */}
        <div className="mb-6">
          <h3 className="font-semibold text-slate-800 mb-3">Articles commandés</h3>
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-sm text-slate-600 text-center py-2">
              Détails des articles indisponibles
            </p>
          </div>
        </div>

        {/* Total */}
        <div className="border-t border-slate-200 pt-4">
          <div className="flex justify-between items-center text-lg font-bold text-slate-800">
            <span>Total:</span>
            <span className="text-green-600">{order.total_amount.toFixed(2)}€</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-2">
          <Button 
            className="w-full" 
            variant="outline"
          >
            <Printer className="w-4 h-4 mr-2" />
            Imprimer le reçu
          </Button>
          
          {order.status !== 'completed' && order.status !== 'cancelled' && (
            <Button 
              className="w-full bg-red-600 hover:bg-red-700" 
              variant="outline"
            >
              Annuler la commande
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}