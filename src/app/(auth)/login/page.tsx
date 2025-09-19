"use client"

import React, { useState, useEffect } from "react";
import { createPageUrl } from "@/utils/createPageUrl";
import { User, me as getCurrentUser } from "@/services/userService";
import LoginForm from "@/components/auth/LoginForm"; // Import the User type

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const checkCurrentUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (currentUser && currentUser.is_active) {
          // Redirection selon le rôle
          const destination = currentUser.role === 'admin' || currentUser.role === 'manager' || currentUser.role === 'chef' 
                            ? 'dashboard' 
                            : 'pos';
          window.location.href = createPageUrl(destination);
          return;
        }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        // Utilisateur non connecté, continuer l'affichage de la page
        console.log("Utilisateur non connecté");
      }
      setIsLoading(false);
    };

    checkCurrentUser();
  }, []);

  const handleLoginSuccess = (user: User) => {
    // Redirection après connexion réussie
    let destination;
    if (user.role === 'cashier') {
      destination = 'pos';
    } else {
      // Pour admin, manager, chef, et employee
      destination = 'dashboard';
    }
    
    setTimeout(() => {
      window.location.href = createPageUrl(destination);
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Décoration d'arrière-plan */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="relative w-full max-w-md">
        <LoginForm onSuccess={handleLoginSuccess} />
      </div>
    </div>
  );
}
