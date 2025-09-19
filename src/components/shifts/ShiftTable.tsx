import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { fr } from "date-fns/locale"; // Import the French locale
import { User } from "@/services/userService";
import { Skeleton } from "@/components/ui/skeleton";
import { Shift } from "@/types/shift"; // Import Shift type

export default function ShiftTable({ shifts, users, onEdit, onDelete, isLoading }: { shifts: Shift[]; users: User[]; onEdit: (shift: Shift) => void; onDelete: (id: string) => void; isLoading: boolean }) {
  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user ? user.full_name : "Utilisateur inconnu";
  };
  
  if (isLoading) {
    return (
        <div className="space-y-2">
            {Array(5).fill(0).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-8 w-1/5" />
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-8 w-10" />
                </div>
            ))}
        </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Employé</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Horaires</TableHead>
            <TableHead>Durée</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shifts.map((shift) => {
            const startTime = new Date(shift.startTime);
            const endTime = new Date(shift.endTime);
            const durationMs = endTime.getTime() - startTime.getTime();
            const durationHours = Math.floor(durationMs / (1000 * 60 * 60));
            const durationMinutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
            
            return (
              <TableRow key={shift.id}> 
                <TableCell className="font-medium">{getUserName(shift.userId)}</TableCell>
                <TableCell>{format(startTime, "EEEE d MMMM", { locale: fr })}</TableCell>
                <TableCell>
                  <span className="font-mono bg-slate-100 p-1 rounded">
                    {format(startTime, "HH:mm")} - {format(endTime, "HH:mm")}
                  </span>
                </TableCell>
                 <TableCell>{`${durationHours}h ${durationMinutes}min`}</TableCell>
                <TableCell className="text-sm text-slate-600">{shift.notes || "-"}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => onEdit(shift)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onDelete(shift.id)} className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
       {shifts.length === 0 && !isLoading && (
          <p className="p-4 text-center text-slate-500">Aucun horaire planifié pour cette période.</p>
      )}
    </div>
  );
}