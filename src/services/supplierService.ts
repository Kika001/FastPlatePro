import { Supplier } from "@/types/supplier";

export async function list(): Promise<Supplier[]> {
  const res = await fetch("/api/suppliers");
  if (!res.ok) throw new Error("Erreur chargement fournisseurs");
  return await res.json();
}

export async function create(data: Omit<Supplier, "id">): Promise<Supplier> {
  const res = await fetch("/api/suppliers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur création fournisseur");
  return await res.json();
}

export async function update(id: string, data: Partial<Supplier>): Promise<Supplier> {
  const res = await fetch(`/api/suppliers/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur mise à jour fournisseur");
  return await res.json();
}

export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/suppliers/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erreur suppression fournisseur");
}