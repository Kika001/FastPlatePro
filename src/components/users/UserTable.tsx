import React from "react";
import { User } from "@/services/userService";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, UserCheck, UserX } from "lucide-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

const roleColors: { [key: string]: string } = {
  admin: "bg-red-100 text-red-800 border-red-200",
  manager: "bg-purple-100 text-purple-800 border-purple-200",
  chef: "bg-amber-100 text-amber-800 border-amber-200",
  cashier: "bg-blue-100 text-blue-800 border-blue-200",
  employee: "bg-green-100 text-green-800 border-green-200"
};

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onToggleActive: (user: User) => void;
  isLoading: boolean;
}

export default function UserTable({ users, onEdit, onToggleActive, isLoading }: UserTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array(5).fill(0).map((_, i) => (
          <div key={i} className="flex items-center justify-between p-3">
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-8 w-1/5" />
            <Skeleton className="h-8 w-1/6" />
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
            <TableHead>Nom</TableHead>
            <TableHead>Rôle</TableHead>
            <TableHead>Département</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date d&apos;embauche</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="font-medium">{user.full_name}</div>
                <div className="text-sm text-slate-500">{user.email}</div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className={`${roleColors[user.role] || "bg-gray-100 text-gray-800"}`}>{user.role}</Badge>
              </TableCell>
              <TableCell className="capitalize">{user.department}</TableCell>
              <TableCell>
                <Badge variant={user.is_active ? "default" : "outline"} className={user.is_active ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}>
                  {user.is_active ? "Actif" : "Inactif"}
                </Badge>
              </TableCell>
              <TableCell>
                {user.hire_date ? format(new Date(user.hire_date), "dd/MM/yyyy") : "-"}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => onEdit(user)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onToggleActive(user)}>
                      {user.is_active ? (
                        <><UserX className="w-4 h-4 mr-2" />Désactiver</>
                      ) : (
                        <><UserCheck className="w-4 h-4 mr-2" />Activer</>
                      )}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}