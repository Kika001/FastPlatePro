export interface Product {
    id: number; // Identifiant du produit
    name: string; // Nom du produit
    description?: string; // Description du produit
    sale_price: number; // Prix de vente du produit
    category_id: number | null; // ID de la catégorie du produit
    is_available_for_sale: boolean; // Disponibilité
    image_url?: string; // URL de l'image
    barcode?: string; // Code-barres du produit
}