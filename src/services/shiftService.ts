import type { Shift } from "@/types/shift";

/**
 * Lists all shifts from the backend API.
 */
export async function list(): Promise<Shift[]> {
  const res = await fetch("/api/shifts", { method: "GET" });
  if (!res.ok) throw new Error("Error fetching shifts");
  return await res.json();
}

/**
 * Creates a new shift via the backend API.
 */
export async function create(data: Omit<Shift, "id">): Promise<Shift> {
  const res = await fetch("/api/shifts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error creating shift");
  return await res.json();
}

/**
 * Updates a shift via the backend API.
 */
export async function update(id: string, data: Partial<Shift>): Promise<Shift> {
  const res = await fetch(`/api/shifts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error updating shift");
  return await res.json();
}

/**
 * Deletes a shift via the backend API.
 */
export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/shifts/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error deleting shift");
}
