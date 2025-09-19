import { Ingredient } from "@/types/ingredient";

export async function list(): Promise<Ingredient[]> {
  const res = await fetch("/api/ingredients");
  if (!res.ok) throw new Error("Erreur chargement ingrédients");
  return await res.json();
}

export async function create(data: Omit<Ingredient, "id">): Promise<Ingredient> {
  const res = await fetch("/api/ingredients", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur création ingrédient");
  return await res.json();
}

export async function update(id: string, data: Partial<Ingredient>): Promise<Ingredient> {
  const res = await fetch(`/api/ingredients/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur mise à jour ingredient");
  return await res.json();
}

export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/ingredients/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erreur suppression ingredient");
}