export type UserRole = 'admin' | 'manager' | 'chef' | 'cashier' | 'employee';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  username: string;
  role: UserRole;
  avatar_url?: string;
  location_id?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  profile?: UserProfile;
}

// Définition des permissions par rôle
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: [
    'dashboard:view',
    'dashboard:edit',
    'inventory:view',
    'inventory:edit',
    'recipes:view',
    'recipes:edit',
    'sales:view',
    'sales:edit',
    'pos:view',
    'pos:edit',
    'kds:view',
    'kds:edit',
    'personnel:view',
    'personnel:edit',
    'settings:view',
    'settings:edit',
    'reports:view',
    'reports:edit',
    'tasks:view',
    'tasks:edit',
  ],
  manager: [
    'dashboard:view',
    'inventory:view',
    'inventory:edit',
    'recipes:view',
    'recipes:edit',
    'sales:view',
    'pos:view',
    'kds:view',
    'personnel:view',
    'reports:view',
    'tasks:view',
    'tasks:edit',
  ],
  chef: [
    'dashboard:view',
    'inventory:view',
    'recipes:view',
    'kds:view',
    'kds:edit',
    'tasks:view',
  ],
  cashier: [
    'pos:view',
    'pos:edit',
    'sales:view',
    'tasks:view',
  ],
  employee: [
    'dashboard:view',
    'tasks:view',
    'tasks:complete',
  ],
};

// Fonction utilitaire pour vérifier si un utilisateur a une permission spécifique
export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) || false;
}

// Fonction pour obtenir la page de redirection par défaut selon le rôle
export function getDefaultRedirectPath(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/dashboard';
    case 'manager':
      return '/dashboard';
    case 'chef':
      return '/kds';
    case 'cashier':
      return '/pos';
    case 'employee':
      return '/tasks';
    default:
      return '/dashboard';
  }
}