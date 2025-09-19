export interface Ingredient {
    id: number; // Identifiant de l'ingrédient
    name: string; // Nom de l'ingrédient
    unit_of_measure: 'mg' | 'kg' | 'ml' | 'l' | 'pièce'; // Unité de mesure
    low_stock_threshold: number;
    current_stock: number;
    cost_per_unit: number | null;
    location_id: number;
    supplier_id?: number;
}