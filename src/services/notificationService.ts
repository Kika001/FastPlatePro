import { Notification } from "@/types/notification";

export async function list(): Promise<Notification[]> {
  const res = await fetch("/api/notifications");
  if (!res.ok) throw new Error("Erreur chargement notifications");
  return await res.json();
}

export async function create(data: Omit<Notification, "id">): Promise<Notification> {
  const res = await fetch("/api/notifications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur création notification");
  return await res.json();
}

export async function update(id: string, data: Partial<Notification>): Promise<Notification> {
  const res = await fetch(`/api/notifications/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur mise à jour notification");
  return await res.json();
}

export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/notifications/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erreur suppression notification");
}