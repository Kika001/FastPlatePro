"use client"

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";
import { Shift } from "@/types/shift";
import { User } from "@/services/userService";

export default function ShiftDialog({ isOpen, onClose, onSave, shift, users }: { isOpen: boolean; onClose: () => void; onSave: (shiftData: Partial<Shift>) => void; shift: Shift | null; users: User[] }) {
  const [formData, setFormData] = useState({
    user_id: "",
    date: "",
    start_time_str: "09:00",
    end_time_str: "17:00",
    notes: ""
  });

  useEffect(() => {
    if (shift) {
      setFormData({
        user_id: shift.userId || "",
        date: format(new Date(shift.startTime), "yyyy-MM-dd"),
        start_time_str: format(new Date(shift.startTime), "HH:mm"),
        end_time_str: format(new Date(shift.endTime), "HH:mm"),
        notes: shift.notes || ""
      });
    } else {
      setFormData({
        user_id: "",
        date: format(new Date(), "yyyy-MM-dd"),
        start_time_str: "09:00",
        end_time_str: "17:00",
        notes: ""
      });
    }
  }, [shift, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Combiner la date et l'heure pour créer des objets Date complets
    const start_time = new Date(`${formData.date}T${formData.start_time_str}`);
    const end_time = new Date(`${formData.date}T${formData.end_time_str}`);
    
    // Gérer le cas où le shift se termine le lendemain
    if (end_time < start_time) {
        end_time.setDate(end_time.getDate() + 1);
    }

    onSave({
      userId: formData.user_id, // Assuming userId is the correct property name in Shift type
      startTime: start_time.toISOString(), // Corrected property name to startTime
      endTime: end_time.toISOString(), // Corrected property name to endTime
      notes: formData.notes
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{shift ? "Modifier l'horaire" : "Planifier un horaire"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user_id" className="text-right">Employé</Label>
            <Select value={formData.user_id} onValueChange={(value) => handleSelectChange('user_id', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Sélectionner un employé" />
              </SelectTrigger>
              <SelectContent>
                {users.map(user => (
                  <SelectItem key={user.id} value={user.id}>{user.full_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">Date</Label>
            <Input id="date" name="date" type="date" value={formData.date} onChange={handleChange} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="start_time" className="text-right">Horaires</Label>
            <div className="col-span-3 grid grid-cols-2 gap-2">
              <Input id="start_time" name="start_time_str" type="time" value={formData.start_time_str} onChange={handleChange} />
              <Input id="end_time" name="end_time_str" type="time" value={formData.end_time_str} onChange={handleChange} />
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="notes" className="text-right">Notes</Label>
            <Textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleSave} disabled={!formData.user_id || !formData.date}>Enregistrer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}