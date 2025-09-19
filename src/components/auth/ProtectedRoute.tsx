"use client"

import React, { useState, useEffect } from "react";
import { User } from "@/services/userService"; // Assuming this is the service object
import { me as getCurrentUser } from "@/services/userService"; 
import { createPageUrl } from "@/utils/createPageUrl";

export default function ProtectedRoute({ 
  children,
  allowedRoles = [],
  redirectTo = "Auth",
  fallback = null 
}: { children: React.ReactElement, allowedRoles?: string[], redirectTo?: string, fallback?: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Changed initial state to true
  const [currentUser, setCurrentUser] = useState<User | null>(null); // Specify UserType for currentUser

  const checkAuth = React.useCallback(async () => {
    try {
      const user = await getCurrentUser();
      
      if (!user || !user.is_active) {
        // Redirection vers la page d'authentification
        window.location.href = createPageUrl(redirectTo);
        return;
      }

      // Vérifier les permissions si des rôles sont spécifiés
      if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        // Redirection vers une page autorisée selon le rôle
        const defaultPage = user.role === 'chef' ? 'Dashboard' :
                           user.role === 'admin' || user.role === 'manager' ? 'Dashboard' : 
                           'POS';
        window.location.href = createPageUrl(defaultPage);
        return;
      }

      setCurrentUser(user); // user is of type UserType, which is assignable to UserType | null
      setIsAuthenticated(true);
    } catch (error) {
      // Erreur d'authentification, redirection
      console.error("Erreur d'authentification:", error);
      window.location.href = createPageUrl(redirectTo);
    }
    setIsLoading(false);
  }, [allowedRoles, redirectTo]);

  useEffect(() => { 
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return fallback || (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Vérification des permissions...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return fallback || (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            Accès non autorisé
          </h2>
          <p className="text-slate-600">
            Redirection en cours...
          </p>
        </div>
      </div>
    );
  }

  return React.cloneElement(children as React.ReactElement<{ currentUser: User | null }>, { currentUser });
}