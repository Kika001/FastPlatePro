import { OrderItem } from "@/types/orderItem";

export async function list(): Promise<OrderItem[]> {
  const res = await fetch("/api/order-items");
  if (!res.ok) throw new Error("Erreur chargement items commande");
  return await res.json();
}

export async function bulkCreate(data: Omit<OrderItem, "id">[]): Promise<OrderItem[]> {
  const res = await fetch("/api/order-items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur création item commande");
  return await res.json();
}

export async function update(id: string, data: Partial<OrderItem>): Promise<OrderItem> {
  const res = await fetch(`/api/order-items/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur mise à jour orderItem");
  return await res.json();
}

export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/order-items/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erreur suppression orderItem");
}