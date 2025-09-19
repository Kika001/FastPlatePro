import React from "react";
import { Order } from "@/types/order";
import { Product } from "@/types/product";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface TopProductsProps {
  orders: Order[];
  products: Product[];
  isLoading: boolean;
}

type ProductSales = Product & { sales: number };

export default function TopProducts({ orders, products, isLoading }: TopProductsProps) {
  const getTopProducts = (): ProductSales[] => {
    // Compter les ventes par produit
    
    orders.forEach(() => {
      // Note: En production, il faudrait joindre avec OrderItem
      // Pour cette démo, on simule avec les données disponibles
      // Assuming each order has a product_id for simplicity in this demo
      // if (order.product_id) {
      //   productSales[order.product_id] = (productSales[order.product_id] || 0) + 1;
      // }
    });

    // Pour la démo, on retourne les premiers produits
    return products.slice(0, 5).map((product: Product) => ({
      ...product,
      sales: Math.floor(Math.random() * 50) + 10 // Simulated sales
    })).sort((a: ProductSales, b: ProductSales) => b.sales - a.sales);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top Produits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i: number) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-12 h-12 rounded-lg" />
                  <div>
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-16 mt-1" />
                  </div>
                </div>
                <Skeleton className="h-6 w-12" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const topProducts = getTopProducts();

  return (
    <Card className="shadow-sm border border-slate-200">
      <CardHeader>
        <CardTitle className="text-slate-800">Top Produits</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProducts.map((product: ProductSales, index: number) => (
            <div key={product.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${
                  ['bg-yellow-500', 'bg-gray-400', 'bg-amber-600', 'bg-blue-500', 'bg-green-500'][index]
                }`}>
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-slate-800 text-sm">{product.name}</p>
                  <p className="text-xs text-slate-500">{product.sale_price?.toFixed(2)}€</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                {product.sales} ventes
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}