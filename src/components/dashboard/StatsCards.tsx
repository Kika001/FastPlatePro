import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

interface StatsCardsProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  bgColor: string;
  trend?: string;
}

export default function StatsCards({ title, value, icon: Icon, bgColor, trend }: StatsCardsProps) {
  const textColorClass = bgColor.replace('bg-', 'text-');
  const darkTextColorClass = textColorClass.replace('500', '400'); // A bit lighter for dark mode

  return (
    <Card className="relative overflow-hidden bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-6 -translate-y-6 ${bgColor} rounded-full opacity-10 dark:opacity-20`} />
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-200 mt-1">{value}</p>
          </div>
          <div className={`p-3 rounded-lg ${bgColor} bg-opacity-15 dark:bg-opacity-25`}>
            <Icon className={`w-5 h-5 ${textColorClass} dark:${darkTextColorClass}`} />
          </div>
        </div>
      </CardHeader>
      {trend && (
        <CardContent className="pt-0">
          <div className="flex items-center text-sm">
            <TrendingUp className="w-4 h-4 mr-1 text-green-500 dark:text-green-400" />
            <span className="text-green-600 dark:text-green-400 font-medium">{trend}</span>
          </div>
        </CardContent>
      )}
    </Card>
  );
}