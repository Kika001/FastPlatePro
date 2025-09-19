"use client"

import React, { useState, useEffect } from "react";
import { Order } from "@/types/order";
import { Ingredient } from "@/types/ingredient";
import { Product } from "@/types/product";
import { OrderItem } from "@/types/orderItem";
import { list as listOrder } from "@/services/orderService";
import { list as listIngredient } from "@/services/ingredientService";
import { list as listProduct } from "@/services/productService";
import { list as listOrderItem } from "@/services/orderItemService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";
import { format} from "date-fns";

function downloadCSV(data: (string | number)[][], headers: string[], filename: string) {
  const csvContent = "data:text/csv;charset=utf-8," 
    + headers.join(",") + "\n"
    + data.map(e => e.join(",")).join("\n");
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link as Node);
}

const SalesReport = ({ orders}: { orders: Order[]; products: Product[] }) => {
    const data = orders.map(order => ({
        date: format(new Date(order.created_date || 0), 'yyyy-MM-dd'),
        orderNumber: order.order_number,
        customer: order.customer_name || 'Client',
        total: order.total_amount.toFixed(2),
        paymentMethod: order.payment_method
    }));
    
    const handleDownload = () => {
        const headers = ["Date", "Numero Commande", "Client", "Total (MAD)", "Methode Paiement"]; // Explicitly define headers as string[]
        const csvData = data.map(row => [row.date, row.orderNumber || '', row.customer || '', row.total, row.paymentMethod || '']);
        downloadCSV(csvData, headers, `rapport_ventes_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Rapport des Ventes</CardTitle>
                <div>
                  <Button variant="outline" size="sm" onClick={() => window.print()} className="mr-2"><Printer className="w-4 h-4 mr-2"/>Imprimer</Button>
                  <Button size="sm" onClick={handleDownload}><Download className="w-4 h-4 mr-2"/>CSV</Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="overflow-auto max-h-96">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commande</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                           {data.map((row, i) => (
                               <tr key={i}>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm">{row.date}</td>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm">{row.orderNumber}</td>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{row.total} MAD</td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
};

const InventoryReport = ({ ingredients }: { ingredients: Ingredient[] }) => {
    const data = ingredients.map(ing => ({
        name: ing.name,
        stock: ing.current_stock,
        unit: ing.unit_of_measure,
        threshold: ing.low_stock_threshold,
        status: ing.current_stock <= ing.low_stock_threshold ? 'Bas' : 'OK'
    }));

     const handleDownload = () => {
        const headers = ["Ingredient", "Quantite Stock", "Unite", "Seuil Bas", "Statut"]; // Explicitly define headers as string[]
        const csvData = data.map(row => [row.name, row.stock, row.unit || '', row.threshold || '', row.status]);
        downloadCSV(csvData, headers, `rapport_inventaire_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Rapport d&apos;Inventaire</CardTitle>
                <div>
                  <Button variant="outline" size="sm" onClick={() => window.print()} className="mr-2"><Printer className="w-4 h-4 mr-2"/>Imprimer</Button>
                  <Button size="sm" onClick={handleDownload}><Download className="w-4 h-4 mr-2"/>CSV</Button>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="overflow-auto max-h-96">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ingrédient</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                           {data.map((row, i) => (
                               <tr key={i} className={row.status === 'Bas' ? 'bg-red-50' : ''}>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{row.name}</td>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm">{row.stock} {row.unit}</td>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm">
                                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${row.status === 'Bas' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                        {row.status}
                                      </span>
                                   </td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
};

export default function ReportsPage() { 
    const [data, setData] = useState<{ orders: Order[]; ingredients: Ingredient[]; products: Product[]; orderItems: OrderItem[] }>({
        orders: [],
        ingredients: [],
        products: [],
        orderItems: []
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                const [orders, ingredients, products, orderItems] = await Promise.all([
                    listOrder(), // Limite pour la performance
                    listIngredient(),
                    listProduct(),
                    listOrderItem()
                ]) as [Order[], Ingredient[], Product[], OrderItem[]]; // Explicitly cast to the expected tuple type
                setData({ orders, ingredients, products, orderItems });
            } catch (error) {
                console.error("Erreur chargement des données de rapports:", error);
            }
            setIsLoading(false);
        };
        loadData();
    }, []);

    if (isLoading) return <p className="p-6">Chargement des données pour les rapports...</p>;

    return (
        <div className="p-6 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 mb-6">Rapports</h1>
                <div className="space-y-6">
                    <SalesReport orders={data.orders} products={data.products} />
                    <InventoryReport ingredients={data.ingredients} />
                </div>
            </div>
        </div>
    );
}