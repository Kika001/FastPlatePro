"use client"

import React, { useMemo } from "react";
import { Product } from "@/types/product";
import { Ingredient } from "@/types/ingredient";
import { Recipe } from "@/types/recipe";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, DollarSign, Package } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface ProfitabilityAnalysisProps {
  products: Product[];
  ingredients: Ingredient[];
  recipes: Recipe[];
  isLoading: boolean;
}

type ProfitabilityData = Product & {
  recipe_cost: number;
  margin: number;
  margin_percentage: number;
  ingredients_count: number;
};

export default function ProfitabilityAnalysis({ products, ingredients, recipes, isLoading }: ProfitabilityAnalysisProps) {
  
  const profitabilityData: ProfitabilityData[] = useMemo(() => {
    if (!products || !ingredients || !recipes) return [];
    
    return products.map((product: Product) => {
      const productRecipes = recipes.filter((recipe: Recipe) => parseInt(recipe.product_id || '0') === product.id);
      
      let totalCost = 0;
      productRecipes.forEach((recipe: Recipe) => {
        recipe.ingredients.forEach((recipeIngredient) => {
          const ingredient = ingredients.find((ing: Ingredient) => ing.id === parseInt(recipeIngredient.ingredient_id));
          if (ingredient) {
            totalCost += (recipeIngredient.quantity || 0) * (ingredient.cost_per_unit || 0);
          }
        });
      });
      
      const margin = (product.sale_price || 0) - totalCost;
      const marginPercentage = product.sale_price > 0 ? (margin / product.sale_price) * 100 : 0;
      
      return {
        ...product,
        recipe_cost: totalCost,
        margin: margin,
        margin_percentage: marginPercentage,
        ingredients_count: productRecipes.length
      };
    }).sort((a: ProfitabilityData, b: ProfitabilityData) => b.margin_percentage - a.margin_percentage);
  }, [products, ingredients, recipes]);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Analyse de Rentabilité</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const averageMargin = profitabilityData.length > 0 
    ? profitabilityData.reduce((sum: number, item: ProfitabilityData) => sum + item.margin_percentage, 0) / profitabilityData.length 
    : 0;

  const topPerformers = profitabilityData.filter((item: ProfitabilityData) => item.margin_percentage > averageMargin);
  const lowPerformers = profitabilityData.filter((item: ProfitabilityData) => item.margin_percentage < 20);

  return (
    <Card className="shadow-sm border border-slate-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-slate-800 flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Analyse de Rentabilité
          </CardTitle>
          <div className="text-right">
            <p className="text-sm text-slate-500">Marge moyenne</p>
            <p className="text-lg font-bold text-green-600">{averageMargin.toFixed(1)}%</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Résumé rapide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Très rentables</span>
            </div>
            <p className="text-xl font-bold text-green-700">{topPerformers.length}</p>
            <p className="text-xs text-green-600">Produits au-dessus de la moyenne</p>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-800">Faible marge</span>
            </div>
            <p className="text-xl font-bold text-red-700">{lowPerformers.length}</p>
            <p className="text-xs text-red-600">Produits &lt; 20% de marge</p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Sans recette</span>
            </div>
            <p className="text-xl font-bold text-blue-700">
              {profitabilityData.filter((p: ProfitabilityData) => p.ingredients_count === 0).length}
            </p>
            <p className="text-xs text-blue-600">Produits à configurer</p>
          </div>
        </div>

        {/* Tableau détaillé */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>Prix de vente</TableHead>
                <TableHead>Coût ingrédients</TableHead>
                <TableHead>Marge MAD</TableHead>
                <TableHead>Marge %</TableHead>
                <TableHead>Performance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profitabilityData.slice(0, 8).map((item: ProfitabilityData) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    <div>
                      <p className="text-sm">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.ingredients_count} ingrédient(s)
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{item.sale_price.toFixed(2)} MAD</TableCell>
                  <TableCell>
                    {item.recipe_cost > 0 ? `${item.recipe_cost.toFixed(2)} MAD` : 'N/A'}
                  </TableCell>
                  <TableCell>
                    <span className={item.margin >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {item.margin.toFixed(2)} MAD
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={Math.min(100, Math.max(0, item.margin_percentage))} 
                        className="w-16 h-2"
                      />
                      <span className={`text-sm font-medium ${
                        item.margin_percentage >= 30 ? 'text-green-600' :
                        item.margin_percentage >= 20 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {item.margin_percentage.toFixed(1)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      item.margin_percentage >= 30 ? 'default' :
                      item.margin_percentage >= 20 ? 'secondary' : 'destructive'
                    }>
                      {item.margin_percentage >= 30 ? 'Excellent' :
                       item.margin_percentage >= 20 ? 'Correct' : 
                       item.ingredients_count === 0 ? 'À configurer' : 'Faible'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {profitabilityData.length === 0 && (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Aucune donnée de rentabilité disponible</p>
            <p className="text-sm text-slate-400 mt-1">
              Configurez les recettes pour analyser la rentabilité
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}