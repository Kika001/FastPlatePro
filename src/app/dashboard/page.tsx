"use client"

import React, { useState, useEffect, useCallback } from "react";
import { me as getCurrentUser } from "@/services/userService"; 
import { list as listOrders } from "@/services/orderService";
import { list as listProducts } from "@/services/productService";
import { list as listIngredients } from "@/services/ingredientService";
import { list as listRecipes } from "@/services/recipeService";
import { list as listNotifications, update as updateNotification } from "@/services/notificationService";  //, update as updateNotification
import type { Order } from "@/types/order";
import type { Product } from "@/types/product";
import type { Ingredient } from "@/types/ingredient";
import type { Recipe } from "@/types/recipe";
import type { Notification } from "@/types/notification";
import { createPageUrl } from "@/utils/createPageUrl";
import { useRouter } from "next/navigation";
import { DollarSign, ShoppingBag, TrendingUp, AlertTriangle } from "lucide-react";
import type { User } from "@/services/userService"; // <-- Importez le type User depuis userService

import StatsCards from "@/components/dashboard/StatsCards";
import SalesChart from "@/components/dashboard/SalesChart";
import TopProducts from "@/components/dashboard/TopProducts";
import RecentOrders from "@/components/dashboard/RecentOrders";
import NotificationPanel from "@/components/dashboard/NotificationPanel";
import ProfitabilityAnalysis from "@/components/dashboard/ProfitabilityAnalysis";
import ChefDashboard from "@/components/dashboard/ChefDashboard";
import EmployeeDashboard from "@/components/dashboard/EmployeeDashboard";

// Vue pour Admin/Manager
function AdminManagerDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadAdminData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [ordersData, productsData, ingredientsData, recipesData, notificationsData] = await Promise.all([
        listOrders(),
        listProducts(),
        listIngredients(),
        listRecipes(),
        listNotifications()
      ]);
      
      setOrders(ordersData);
      setProducts(productsData);
      setIngredients(ingredientsData);
      setRecipes(recipesData);
      setNotifications(notificationsData);
    } catch (error) {
      console.error("Erreur chargement dashboard admin:", error);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => { 
    loadAdminData();
  }, [loadAdminData]);

  const todayOrders = orders.filter(order => new Date(order.created_date ? order.created_date : new Date(0)).toDateString() === new Date().toDateString());
  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total_amount, 0);
  const averageOrderValue = todayOrders.length > 0 ? todayRevenue / todayOrders.length : 0;
  const unreadNotifications = notifications.filter(n => !n.is_read).length;

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
          <p className="text-slate-600">Vue d&apos;ensemble de votre restaurant</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCards
            title="Ventes du jour"
            value={`${todayRevenue.toFixed(2)} MAD`}
            icon={DollarSign}
            bgColor="bg-green-500"
            trend="+12% vs hier"
          />
          <StatsCards
            title="Commandes du jour"
            value={todayOrders.length}
            icon={ShoppingBag}
            bgColor="bg-blue-500"
            trend="+8% vs hier"
          />
          <StatsCards
            title="Panier moyen"
            value={`${averageOrderValue.toFixed(2)} MAD`}
            icon={TrendingUp}
            bgColor="bg-purple-500"
            trend="+5% vs hier"
          />
          <StatsCards
            title="Alertes"
            value={unreadNotifications}
            icon={AlertTriangle}
            bgColor="bg-orange-500"
            trend={unreadNotifications > 0 ? "Action requise" : "Tout va bien"}
          />
        </div>
        <div className="grid lg:grid-cols-4 gap-6 mb-6">
          <div>
            <NotificationPanel 
              notifications={notifications.slice(0, 5)} 
              onMarkAsRead={async (id: string) => {
                await updateNotification(id, { is_read: true });
                loadAdminData();
              }}
            />
          </div>
          <div className="lg:col-span-3">
            <ProfitabilityAnalysis
              products={products}
              ingredients={ingredients}
              recipes={recipes}
              isLoading={isLoading}
            />
          </div>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SalesChart orders={orders} isLoading={isLoading} />
          </div>
          <div>
            <TopProducts orders={orders} products={products} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-3">
            <RecentOrders orders={orders.slice(0, 10)} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Vue pour l'Employé (placeholder pour l'instant) - This is the original EmployeeDashboard
// The new import for EmployeeDashboard will replace this placeholder or provide actual content.
// For now, I will keep the original placeholder for EmployeeDashboard as the request only specified import.
// If the actual component file content changed, it would be in a separate instruction.
/*
function EmployeeDashboard() {
  return (
    <div className="p-6 bg-slate-50 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard Employé</h1>
        <p className="text-slate-600">Bienvenue sur votre espace de travail. Contenu en cours de développement.</p>
      </div>
    </div>
  );
}
*/

// Page principale qui gère le routage par rôle
export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUserRole = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
          // Rediriger les caissiers vers POS directement
          if (currentUser.role === 'cashier') {
            router.push(createPageUrl("pos"));
          }
        } else {
          router.push(createPageUrl("auth")); // Redirige si pas connecté
        }
      } catch (error) {
        console.error("Erreur d'authentification:", error);
        router.push(createPageUrl("auth"));
      }
      setIsLoading(false);
    };
    checkUserRole();
  }, [router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
         <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Redirection selon le rôle
  if (user.role === 'admin' || user.role === 'manager') {
    return <AdminManagerDashboard />;
  }

  if (user.role === 'chef') {
    return <ChefDashboard />;
  }

  if (user.role === 'employee') {
    return <EmployeeDashboard />;
  }

  return null; // Redirection déjà effectuée pour les autres rôles
}
