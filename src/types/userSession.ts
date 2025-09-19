export interface UserSession {
    user_id: string; // ID de l'utilisateur
    session_token: string; // Token de session
    expires: string; // Date d'expiration (ISO)
    device_info?: string; // Information sur l'appareil
    ip_address?: string; // Adresse IP
    is_active?: boolean;
}