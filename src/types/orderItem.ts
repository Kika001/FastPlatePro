// This type corresponds to the salesTransactionItems table in the schema
export interface OrderItem {
    id: number; // Identifiant de l'item
    transaction_id: number; // ID de la transaction (commande)
    product_id: number; // ID du produit
    quantity: number; // Quantité commandée
    price_per_unit: number; // Prix unitaire
}