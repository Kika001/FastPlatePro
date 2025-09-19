"use client"

import React, { useState, useEffect } from "react";
import { Supplier } from "@/types/supplier";
import { list as listSupplier, create as createSupplier, update as updateSupplier, del as deleteSupplier } from "@/services/supplierService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search } from "lucide-react";

import SupplierTable from "@/components/suppliers/SupplierTable";
import SupplierDialog from "@/components/suppliers/SupplierDialog";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    setIsLoading(true);
    try {
      const supplierList = await listSupplier();
      setSuppliers(supplierList);
    } catch (error) {
      console.error("Erreur chargement fournisseurs:", error);
    }
    setIsLoading(false);
  };

  const handleOpenDialog = (supplier: Supplier | null = null) => {
    setSelectedSupplier(supplier);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setSelectedSupplier(null);
    setIsDialogOpen(false);
  };

  const handleSaveSupplier = async (supplierData: Partial<Supplier>) => {
    try {
      if (selectedSupplier && selectedSupplier.id) {
        await updateSupplier(selectedSupplier.id.toString(), supplierData);
      } else {
        await createSupplier(supplierData as Omit<Supplier, "id">);
      }
      loadSuppliers();
      handleCloseDialog();
    } catch (error) {
      console.error("Erreur sauvegarde fournisseur:", error);
    }
  };

  const handleDeleteSupplier = async (supplierId: string) => {
    try {
      await deleteSupplier(supplierId);
      loadSuppliers();
    } catch (error) {
      console.error("Erreur suppression fournisseur:", error);
    }
  };

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (supplier.contact_person || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Gestion des Fournisseurs</h1>
            <p className="text-slate-600 mt-1">Gérez vos contacts et partenaires commerciaux.</p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="bg-orange-500 hover:bg-orange-600">
            <PlusCircle className="w-4 h-4 mr-2" />
            Ajouter un fournisseur
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Rechercher par nom ou contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <SupplierTable
              suppliers={filteredSuppliers}
              onEdit={(supplier: Supplier) => handleOpenDialog(supplier)}
              onDelete={handleDeleteSupplier}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        <SupplierDialog
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSave={handleSaveSupplier}
          supplier={selectedSupplier}
        />
      </div>
    </div>
  );
}