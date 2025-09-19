import React from "react";
import type { Ingredient } from "@/types/ingredient";
import type { Supplier } from "@/types/supplier";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
//import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
//import { Progress } from "@/components/ui/progress";
import { Pencil, Trash2, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface IngredientTableProps {
  ingredients: Ingredient[];
  suppliers: Supplier[];
  onEdit: (ingredient: Ingredient) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

export default function IngredientTable({ ingredients, suppliers, onEdit, onDelete, isLoading }: IngredientTableProps) {
  const getSupplierName = (supplierId: number | undefined) => {
    if (!supplierId) return "N/A";
    const supplier = suppliers.find(s => s.id === supplierId);
    return supplier ? supplier.name : "N/A";
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array(5).fill(0).map((_, i) => (
          <div key={i} className="flex items-center space-x-4 p-2">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-24" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Unité</TableHead>
            <TableHead>Fournisseur</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ingredients.map((ingredient) => {
            const isLowStock = ingredient.current_stock && ingredient.low_stock_threshold && ingredient.current_stock <= ingredient.low_stock_threshold;
            return (
              <TableRow key={ingredient.id} className={isLowStock ? 'bg-red-50' : ''}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {isLowStock && <AlertTriangle className="w-4 h-4 text-red-500" />}
                    {ingredient.name}
                  </div>
                </TableCell>
                <TableCell>
                  {ingredient.current_stock}
                </TableCell>
                <TableCell>{ingredient.unit_of_measure}</TableCell>
                <TableCell>{getSupplierName(ingredient.supplier_id)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => onEdit(ingredient)}>
                    <Pencil className="w-4 h-4 text-slate-600" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => onDelete(ingredient.id.toString())}>
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}