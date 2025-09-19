"use client"

import React, { useState, useEffect } from "react";
import { User, list as listUser, create as createUser, update as updateUser } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search } from "lucide-react";

import UserTable from "@/components/users/UserTable";
import UserDialog from "@/components/users/UserDialog";

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const userList = await listUser();
      setUsers(userList);
    } catch (error) {
      console.error("Erreur chargement utilisateurs:", error);
    }
    setIsLoading(false);
  };

  const handleOpenDialog = (user: User | null = null) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setSelectedUser(null);
    setIsDialogOpen(false);
  };

  const handleSaveUser = async (userData: Partial<User>) => {
    try {
      if (selectedUser && selectedUser.id) {
        await updateUser(selectedUser.id, userData);
      } else {
        // En production, le mot de passe serait géré côté backend
        // Pour la démo, on ne le gère pas ici.
        await createUser(userData as Omit<User, "id">);
      }
      loadUsers();
      handleCloseDialog();
    } catch (error) {
      console.error("Erreur sauvegarde utilisateur:", error);
    }
  };

  const handleToggleActive = async (user: User) => {
    try {
      await updateUser(user.id, { is_active: !user.is_active });
      loadUsers();
    } catch (error) {
      console.error("Erreur modification statut utilisateur:", error);
    }
  };

  const filteredUsers = users.filter(user =>
    (user.full_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (user.email || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (user.role || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Gestion des Utilisateurs</h1>
            <p className="text-slate-600 mt-1">Gérez les comptes et les accès de votre équipe.</p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="bg-orange-500 hover:bg-orange-600">
            <PlusCircle className="w-4 h-4 mr-2" />
            Ajouter un utilisateur
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Rechercher par nom, email, rôle..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <UserTable
              users={filteredUsers}
              onEdit={(user: User) => handleOpenDialog(user)}
              onToggleActive={handleToggleActive}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        <UserDialog
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSave={handleSaveUser}
          user={selectedUser}
        />
      </div>
    </div>
  );
}