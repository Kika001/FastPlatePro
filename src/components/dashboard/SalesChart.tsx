import React from "react";
import { Order } from "@/types/order";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, subDays, startOfDay } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

interface SalesChartProps {
  orders: Order[];
  isLoading: boolean;
}

export default function SalesChart({ orders, isLoading }: SalesChartProps) {
  const generateChartData = () => {
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dayStart = startOfDay(date);
      
      const dayOrders = orders.filter((order: Order) => {
        const orderDate = startOfDay(new Date(order.created_date || 0));
        return orderDate.getTime() === dayStart.getTime();
      });
      
      const revenue = dayOrders.reduce((sum: number, order: Order) => sum + order.total_amount, 0);
      
      last7Days.push({
        day: format(date, 'EEE'),
        date: format(date, 'yyyy-MM-dd'),
        revenue: revenue,
        orders: dayOrders.length
      });
    }
    return last7Days;
  };

  if (isLoading) {
    return (
      <Card className="h-80">
        <CardHeader>
          <CardTitle>Ventes des 7 derniers jours</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  const chartData = generateChartData();

  return (
    <Card className="shadow-sm border border-slate-200">
      <CardHeader>
        <CardTitle className="text-slate-800">Ventes des 7 derniers jours</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="day" 
              stroke="#64748b"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(value: number) => `${value} MAD`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }}
              formatter={(value: number, name: string) => [
                name === 'revenue' ? `${value.toFixed(2)} MAD` : value,
                name === 'revenue' ? 'Chiffre d\'affaires' : 'Commandes'
              ]}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#f97316" 
              strokeWidth={3}
              dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
