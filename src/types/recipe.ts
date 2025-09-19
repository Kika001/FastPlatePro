export interface Recipe {
    id: string; // Identifiant de la recette
    name: string; // Nom de la recette
    description?: string; // Description de la recette
    ingredients: Array<{ ingredient_id: string; quantity: number; unit?: string }>; // Liste des ingrédients
    steps?: string[]; // Étapes de préparation
    product_id?: string; // Produit associé
}