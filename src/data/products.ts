import type { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: 1,
    name: "Pita Kebab",
    image_url: "/images/produits/pita-kebab.jpg",
    sale_price: 40,
    description: "Délicieuse pita kebab maison",
    category_id: 1,
    is_available_for_sale: true,
  },
  {
    id: 2,
    name: "Assiette Kebab",
    image_url: "/images/produits/assiette-kebab.jpg",
    sale_price: 50,
    description: "Assiette généreuse de kebab",
    category_id: 1,
    is_available_for_sale: true,
  },
  // autres produits...
];
