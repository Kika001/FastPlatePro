"use client"

import React, { useState, useEffect } from "react";
import type { Order, OrderStatus } from "@/types/order";
import type { Notification } from "@/types/notification";
import { User as UserType, me as getUserMe } from "@/services/userService"; // Corrected import
//import { list as listUser } from "@/services/userService";
import { list as listOrder } from "@/services/orderService";
import { list as listNotifications } from "@/services/notificationService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
//import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { 
  Clock, 
  CheckCircle, 
  User as UserIcon,
  ShoppingBag,
  Bell,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  preparing: "bg-blue-100 text-blue-800 border-blue-200",
  ready: "bg-green-100 text-green-800 border-green-200",
  completed: "bg-gray-100 text-gray-800 border-gray-200"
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

export default function EmployeeDashboard() {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [todayOrders, setTodayOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadEmployeeData();
  }, []);

  const loadEmployeeData = async () => {
    setIsLoading(true);
    try {
      // Charger les données de l'employé connecté
      const user = await getUserMe();
      setCurrentUser(user);

      // Charger les commandes du jour (vue limitée)
      const allOrders = await listOrder();
      const today = new Date().toDateString();
      const todaysOrders = allOrders.filter(order => 
        new Date(order.created_date || 0).toDateString() === today
      );
      setTodayOrders(todaysOrders);

      // Charger les notifications générales (pas confidentielles)
      const allNotifications = await listNotifications();
      const publicNotifications = allNotifications;
      setNotifications(publicNotifications.slice(0, 5));

    } catch (error) {
      console.error("Erreur chargement données employé:", error);
    }
    setIsLoading(false);
  };

  const activeOrders = todayOrders.filter(o => 
    o.status === 'pending' || o.status === 'preparing' || o.status === 'ready'
  );

  const completedOrders = todayOrders.filter(o => o.status === 'completed');

  if (isLoading) {
    return (
      <div className="p-6 bg-slate-50 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-8 w-64 mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* En-tête personnalisé */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Bonjour {currentUser?.full_name || 'Employé'} 👋
          </h1>
          <p className="text-slate-600">
            {format(new Date(), "EEEE d MMMM yyyy")} - Vue d&apos;ensemble de votre journée
          </p>
        </div>

        {/* Statistiques du jour */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700">Commandes du jour</p>
                  <p className="text-3xl font-bold text-blue-800">{todayOrders.length}</p>
                </div>
                <ShoppingBag className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Commandes terminées</p>
                  <p className="text-3xl font-bold text-green-800">{completedOrders.length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-700">Commandes actives</p>
                  <p className="text-3xl font-bold text-orange-800">{activeOrders.length}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Commandes actives */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                  Commandes en cours ({activeOrders.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                {activeOrders.length > 0 ? (
                  activeOrders.map(order => (
                    <div key={order.id} className="border rounded-lg p-4 bg-white">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-slate-800 font-mono">
                          {order.order_number}
                        </h3>
                        <Badge variant="secondary" className={`${statusColors[order.status as keyof typeof statusColors] || ''} border`}>
                          {statusLabels[order.status]}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>{order.customer_name || "Client"}</span>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{format(new Date(order.created_date || 0), "HH:mm")}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    <Clock className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    <p>Aucune commande active pour le moment</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Notifications et profil */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-600" />
                  Notifications ({notifications.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.length > 0 ? (
                  notifications.map(notification => (
                    <div key={notification.id} className="p-3 bg-slate-50 rounded-lg border">
                      <h4 className="font-medium text-slate-800 text-sm">
                        {notification.message}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        {notification.message}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-xs">
                          {notification.type}
                        </Badge>
                        <span className="text-xs text-slate-400">
                          {format(new Date(notification.created_at), "HH:mm")}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 text-slate-500">
                    <Bell className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="text-sm">Aucune notification</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Informations personnelles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-purple-600" />
                  Mon Profil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{currentUser?.full_name}</p>
                    <p className="text-sm text-slate-500">{currentUser?.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-slate-500">Rôle:</span>
                    <p className="font-medium capitalize">{currentUser?.role}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Département:</span>
                    <p className="font-medium capitalize">{currentUser?.department || "N/A"}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Poste:</span>
                    <p className="font-medium">{currentUser?.position || "N/A"}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Statut:</span>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      Actif
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}