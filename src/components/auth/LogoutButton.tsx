"use client"

import React, { useState } from "react";
//import { User } from "@/types/userSession";
import { logout as logoutUser } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { LogOut, Loader2 } from "lucide-react";
import { createPageUrl } from "@/utils/createPageUrl";

export default function LogoutButton({ variant = "ghost", size = "sm", className = "" }: { variant?: "ghost" | "link" | "default" | "destructive" | "outline" | "secondary"; size?: "sm" | "default" | "lg" | "icon"; className?: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      // Appel de la méthode logout intégrée
      await logoutUser();
      
      // Redirection vers la page d'authentification
      window.location.href = createPageUrl("auth");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
      // Forcer la redirection même en cas d'erreur
      window.location.href = createPageUrl("auth");
    }
    setIsLoading(false);
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      disabled={isLoading}
      className={`text-red-600 hover:text-red-700 hover:bg-red-50 ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <LogOut className="w-4 h-4" />
      )}
      {size !== "sm" && (
        <span className="ml-2">
          {isLoading ? "Déconnexion..." : "Se déconnecter"}
        </span>
      )}
    </Button>
  );
}