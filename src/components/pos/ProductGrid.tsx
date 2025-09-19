import React from "react";
import Image from "next/image";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  isLoading: boolean;
}

export default function ProductGrid({ onAddToCart, isLoading }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {Array(12).fill(0).map((_, i) => (
          <Card key={i} className="h-64">
            <CardContent className="p-4">
              <Skeleton className="h-32 w-full rounded-lg mb-3" />
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2 mb-3" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {products.map(product => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-full"
        >
          <Card className="h-full flex flex-col bg-white shadow-md hover:shadow-lg transition-shadow duration-200 border border-slate-200">
            <CardContent className="p-4 flex flex-col h-full">
              <div className="w-full h-32 bg-slate-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-slate-400 text-sm">Pas d&apos;image</div>
                )}
              </div>
              <div className="flex-1 flex flex-col">
                <h3 className="font-semibold text-slate-800 text-sm mb-1 line-clamp-2">{product.name}</h3>
                {product.description && (
                  <p className="text-xs text-slate-500 mb-2 line-clamp-2">{product.description}</p>
                )}
                <div className="flex items-center justify-between mb-3 mt-auto">
                  <span className="font-bold text-lg text-slate-800">{product.sale_price?.toFixed(2)} MAD</span>
                </div>
                <Button
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 h-auto"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Ajouter
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
