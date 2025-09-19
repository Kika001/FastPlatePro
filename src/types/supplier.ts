export interface Supplier {
    id: number; // Identifiant du fournisseur
    name: string; // Nom du fournisseur
    contact_person: string | null; // Nom de la personne contact
    email?: string | null; // Email du fournisseur
    phone?: string | null; // Téléphone du fournisseur
    address?: string | null; // Adresse du fournisseur
    bank_details: string | null; // Coordonnées bancaires
    location_id: number; // ID de l'emplacement
    notes?: string; // Notes supplémentaires
    is_active?: boolean; // Statut d'activité
}