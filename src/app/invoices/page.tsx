"use client"

import React, { useState, useEffect } from "react";
import { Order } from "@/types/order";
import { list as listOrder } from "@/services/orderService";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, Search } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { createPageUrl } from "@/utils/createPageUrl";
import { Input } from "@/components/ui/input";

export default function InvoicesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadCompletedOrders();
  }, []);

  const loadCompletedOrders = async () => {
    setIsLoading(true);
    try {
      const allOrders = await listOrder();
      // On ne liste que les commandes terminées pour les factures
      setOrders(allOrders.filter(o => o.status === 'completed' || o.status === 'cancelled').sort((a, b) => new Date(b.created_date || 0).getTime() - new Date(a.created_date || 0).getTime()));
    } catch (error) {
      console.error("Erreur chargement commandes:", error);
    }
    setIsLoading(false);
  };
  
  const filteredOrders = orders.filter(order =>
    (order.order_number || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (order.customer_name || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Factures</h1>
        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Rechercher par n° commande ou client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Numéro</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Montant Total</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center">Chargement...</TableCell></TableRow>
                ) : filteredOrders.map(order => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono">{order.order_number}</TableCell>
                    <TableCell>{order.customer_name || "Client"}</TableCell>
                    <TableCell>{format(new Date(order.created_date || 0), "dd/MM/yyyy HH:mm")}</TableCell>
                    <TableCell className="font-semibold">{order.total_amount.toFixed(2)} MAD</TableCell>
                    <TableCell>
                      <Button asChild variant="outline" size="sm">
                        <Link href={createPageUrl(`InvoiceDetail?orderId=${order.id}`)}>
                          <Eye className="w-4 h-4 mr-2" />
                          Voir
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
             {filteredOrders.length === 0 && !isLoading && (
              <p className="p-4 text-center text-slate-500">Aucune facture à afficher.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}