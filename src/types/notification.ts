export interface Notification {
    is_read: boolean;
    id: string; // Identifiant de la notification
    message: string; // Message de la notification
    type?: "info" | "warning" | "error" | "success"; // Type de notification
    created_at: string; // Date de création (ISO)
    read?: boolean; // Indique si la notification a été lue
    user_id?: string; // ID de l'utilisateur concerné
}