"use client"

import React, { useState, useEffect } from "react";
import { Ingredient } from "@/types/ingredient";
import { Supplier } from "@/types/supplier";
import { list as listIngredients, create as createIngredient, update as updateIngredient, del as deleteIngredient } from "@/services/ingredientService";
import { list as listSuppliers } from "@/services/supplierService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search } from "lucide-react";

import IngredientTable from "@/components/inventory/IngredientTable";
import IngredientDialog from "@/components/inventory/IngredientDialog";

export default function InventoryPage() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [ingredientList, supplierList] = await Promise.all([
        listIngredients(),
        listSuppliers()
      ]);
      setIngredients(ingredientList);
      setSuppliers(supplierList);
    } catch (error) {
      console.error("Erreur chargement inventaire:", error);
    }
    setIsLoading(false);
  };

  const handleOpenDialog = (ingredient: Ingredient | null = null) => {
    setSelectedIngredient(ingredient as Ingredient | null);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setSelectedIngredient(null);
    setIsDialogOpen(false);
  };

  const handleSaveIngredient = async (ingredientData: Partial<Ingredient>) => {
    try {
      // Assume a default location_id for now, or fetch it from context
      const defaultLocationId = 1; // Placeholder: Replace with actual logic to get location_id

      if (selectedIngredient && selectedIngredient.id) {
        // Update existing ingredient
        const updatedIngredient: Ingredient = {
          ...selectedIngredient, // Start with existing data
          ...ingredientData,     // Overlay with changes from the dialog
          id: selectedIngredient.id, // Ensure ID is present
          location_id: selectedIngredient.location_id || defaultLocationId // Ensure location_id is present
        };
        await updateIngredient(selectedIngredient.id.toString(), updatedIngredient);
      } else {
        // Create new ingredient
        // We need to ensure all required fields for Ingredient are present
        // and provide a dummy id for type compatibility if createIngredient expects it,
        // but the backend will ignore it and generate a new one.
        // Or, more correctly, createIngredient should accept Omit<Ingredient, 'id'>.
        // For now, let's assume createIngredient expects a full Ingredient and we provide a temporary id.
        const newIngredient: Ingredient = {
          id: 0, // Temporary ID for type compatibility, will be ignored by backend
          name: ingredientData.name || '',
          unit_of_measure: ingredientData.unit_of_measure || 'kg', // Default value
          low_stock_threshold: ingredientData.low_stock_threshold || 0,
          current_stock: ingredientData.current_stock || 0,
          cost_per_unit: ingredientData.cost_per_unit || null,
          location_id: ingredientData.location_id || defaultLocationId, // Ensure location_id is present
          // supplier_id is optional, so no need to provide if not present
        };
        await createIngredient(newIngredient);
      }
      loadData();
      handleCloseDialog();
    } catch (error) {
      console.error("Erreur sauvegarde ingrédient:", error);
    }
  };

  const handleDeleteIngredient = async (ingredientId: string) => {
    try {
      await deleteIngredient(ingredientId);
      loadData();
    } catch (error) {
      console.error("Erreur suppression ingrédient:", error);
    }
  };

  const filteredIngredients = ingredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const lowStockCount = ingredients.filter(i => i.current_stock <= i.low_stock_threshold).length;

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Gestion des Stocks</h1>
            <p className="text-slate-600 mt-1">Suivez vos ingrédients et recevez des alertes.</p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="bg-orange-500 hover:bg-orange-600">
            <PlusCircle className="w-4 h-4 mr-2" />
            Ajouter un ingrédient
          </Button>
        </div>
        
        <Card className="mb-6 bg-red-50 border-red-200">
            <CardContent className="p-4 flex items-center justify-center gap-4">
              <div className="text-2xl font-bold text-red-700">{lowStockCount}</div>
              <div className="text-sm text-red-600 font-medium">Ingrédients en stock bas !</div>
            </CardContent>
          </Card>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Rechercher un ingrédient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <IngredientTable
              ingredients={filteredIngredients}
              suppliers={suppliers}
              onEdit={handleOpenDialog}
              onDelete={handleDeleteIngredient}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        <IngredientDialog
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSave={handleSaveIngredient}
          ingredient={selectedIngredient}
          suppliers={suppliers}
        />
      </div>
    </div>
  );
}