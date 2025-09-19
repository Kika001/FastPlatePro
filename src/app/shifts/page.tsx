"use client"

import React, { useState, useEffect } from "react";
import { Shift} from "@/types/shift";
import { User } from "@/services/userService";
import { list as listShift, create as createShift, update as updateShift, del as deleteShift} from "@/services/shiftService";
import { list as listUser } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlusCircle, Filter } from "lucide-react";
import ShiftTable from "@/components/shifts/ShiftTable";
import ShiftDialog from "@/components/shifts/ShiftDialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { subDays, startOfMonth, endOfMonth } from "date-fns";

export default function ShiftsPage() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState("this_month");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [shiftList, userList] = await Promise.all([
        listShift(),
        listUser()
      ]);
      setShifts(shiftList);
      setUsers(userList);
    } catch (error) {
      console.error("Erreur chargement données:", error);
    }
    setIsLoading(false);
  };

  const handleOpenDialog = (shift: Shift | null = null) => {
    setSelectedShift(shift);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setSelectedShift(null);
    setIsDialogOpen(false);
  };

  const handleSaveShift = async (shiftData: Partial<Shift>) => {
    try {
      if (selectedShift) {
        await updateShift(selectedShift.id, shiftData);
      } else {
        await createShift(shiftData as Omit<Shift, "id">);
      }
      loadData();
      handleCloseDialog();
    } catch (error) {
      console.error("Erreur sauvegarde shift:", error);
    }
  };

  const handleDeleteShift = async (shiftId: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet horaire ?")) {
      try {
        await deleteShift(shiftId);
        loadData();
      } catch (error) {
        console.error("Erreur suppression shift:", error);
      }
    }
  };
  
  const getFilteredShifts = () => {
      const now = new Date();
      let startDate, endDate;

      switch(dateRange) {
          case 'last_7_days':
              startDate = startOfDay(subDays(now, 6));
              endDate = endOfDay(now);
              break;
          case 'next_7_days':
              startDate = startOfDay(now);
              endDate = endOfDay(addDays(now, 6));
              break;
          case 'this_month':
          default:
              startDate = startOfMonth(now);
              endDate = endOfMonth(now);
              break;
      }

      return shifts.filter(shift => {
 const shiftDate = new Date(shift.startTime);
          return shiftDate >= startDate && shiftDate <= endDate;
      });
  };
  
  // Fonctions utilitaires pour le filtrage par date
  const startOfDay = (date: Date) => new Date(date.setHours(0, 0, 0, 0));
  const endOfDay = (date: Date) => new Date(date.setHours(23, 59, 59, 999));
  const addDays = (date: Date, days: number) => {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Gestion des Horaires</h1>
            <p className="text-slate-600 mt-1">Planifiez les shifts de votre équipe.</p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="bg-orange-500 hover:bg-orange-600">
            <PlusCircle className="w-4 h-4 mr-2" />
            Planifier un shift
          </Button>
        </div>

        <Card>
          <CardHeader>
             <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-500" />
                <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filtrer par date" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="this_month">Ce mois-ci</SelectItem>
                        <SelectItem value="last_7_days">7 derniers jours</SelectItem>
                        <SelectItem value="next_7_days">7 prochains jours</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ShiftTable
              shifts={getFilteredShifts()}
              users={users}
              onEdit={(shift: Shift) => handleOpenDialog(shift)}
              onDelete={handleDeleteShift}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        <ShiftDialog
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSave={handleSaveShift}
          shift={selectedShift}
          users={users}
        />
      </div>
    </div>
  );
}