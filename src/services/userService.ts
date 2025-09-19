import { signOut } from "@/auth";
//import type {User}  from "@/types/userSession";

export interface User {
  id: string;
  full_name: string;
  email: string;
  username: string;
  phone?: string;
  role: string;
  department?: string;
  position?: string;
  hire_date?: string;
  is_active: boolean;
  last_login_at?: string;
  preferences?: Record<string, unknown>;
}

/**
 * Liste tous les utilisateurs depuis l'API backend
 */
export async function list(): Promise<User[]> {
  const res = await fetch("/api/users", { method: "GET" });
  if (!res.ok) throw new Error("Erreur lors de la récupération des utilisateurs");
  return await res.json();
}

/**
 * Crée un nouvel utilisateur via l'API backend
 */
export async function create(data: Omit<User, "id">): Promise<User> {
  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur lors de la création de l'utilisateur");
  return await res.json();
}

/**
 * Retourne l'utilisateur courant via l'API backend
 */
export async function me(): Promise<User | null> {
  const res = await fetch("/api/auth/session", { method: "GET" });
  if (!res.ok) return null;
  const session = await res.json();
  if (session && session.user) {
    return session.user as User;
  }
  return null;
}

/**
 * Gets the current user's authentication token
 */
export async function getCurrentUserToken(): Promise<string | null> {
  try {
    // In development mode, we'll use a simulated token
    if (process.env.NODE_ENV === 'development') {
      const devUser = localStorage.getItem('foodlog_dev_user');
      if (devUser) {
        return `dev_token_${devUser}`;
      }
    }
    // In production, we would get the actual token from neon
    return null;
  } catch (error) {
    console.error('Error getting current user token:', error);
    return null;
  }
}

export async function update(id: string, data: Partial<User>): Promise<User> {
  const res = await fetch(`/api/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur mise à jour utilisateur");
  return await res.json();
}

export async function del(id: string): Promise<void> {
  const res = await fetch(`/api/users/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erreur suppression utilisateur");
}

export async function logout(): Promise<void> {
  await signOut();
}