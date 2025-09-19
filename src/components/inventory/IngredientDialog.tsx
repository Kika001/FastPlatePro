"use client"

import React, { useState, useEffect } from "react";
import type { Ingredient } from "@/types/ingredient";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Supplier } from "@/types/supplier";

interface IngredientDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (ingredientData: Partial<Ingredient>) => void | Promise<void>;
  ingredient: Ingredient | null;
  suppliers: Supplier[];
}

export default function IngredientDialog({ isOpen, onClose, onSave, ingredient, suppliers }: IngredientDialogProps) {
  const [formData, setFormData] = useState<Partial<Ingredient>>({});

  useEffect(() => {
    if (ingredient) {
      setFormData(ingredient);
    } else {
            setFormData({
        name: "",
        unit_of_measure: "kg",
        current_stock: 0,
        low_stock_threshold: 0,
        supplier_id: undefined
      });
    }
  }, [ingredient, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id as keyof Partial<Ingredient>]: value }));
  };

  const handleSelectChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id as keyof Partial<Ingredient>]: value }));
  };

  const handleSave = () => {
    const dataToSave = {
      ...formData,
      current_stock: parseFloat(formData.current_stock?.toString() || '0'),
      low_stock_threshold: parseFloat(formData.low_stock_threshold?.toString() || '0'),
    };
    onSave(dataToSave as Partial<Ingredient>);
  };

  const units = ["kg", "g", "l", "ml", "pièce"];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{ingredient ? "Modifier l'ingrédient" : "Ajouter un ingrédient"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nom</Label>
            <Input id="name" value={formData.name || ''} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="current_stock" className="text-right">Quantité</Label>
            <Input id="current_stock" type="number" value={formData.current_stock || 0} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="unit_of_measure" className="text-right">Unité</Label>
            <Select value={formData.unit_of_measure} onValueChange={(value) => handleSelectChange("unit_of_measure", value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Choisir une unité" />
              </SelectTrigger>
              <SelectContent>
                {units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="low_stock_threshold" className="text-right">Seuil bas</Label>
            <Input id="low_stock_threshold" type="number" value={formData.low_stock_threshold || 0} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="supplier_id" className="text-right">Fournisseur</Label>
            <Select value={formData.supplier_id?.toString()} onValueChange={(value) => handleSelectChange("supplier_id", value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Choisir un fournisseur" />
              </SelectTrigger>
              <SelectContent>
                {suppliers.map((s: Supplier) => <SelectItem key={s.id} value={s.id.toString()}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Annuler</Button>
          </DialogClose>
          <Button type="submit" onClick={handleSave}>Sauvegarder</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}