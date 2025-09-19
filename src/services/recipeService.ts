import { Recipe } from "@/types/recipe";

export async function list(): Promise<Recipe[]> {
  const res = await fetch("/api/recipes");
  if (!res.ok) throw new Error("Erreur chargement recettes");
  return await res.json();
}

export async function create(data: Omit<Recipe, "id">): Promise<Recipe> {
  const res = await fetch("/api/recipes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur création recette");
  return await res.json();
}

export async function update(id: string, data: Partial<Recipe>): Promise<Recipe> {
  const res = await fetch(`/api/recipes/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur mise à jour recette");
  return await res.json();
}

export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/recipes/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erreur suppression recette");
}