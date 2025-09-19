// Données d'inventaire réelles pour l'application
export const realInventoryData = {
  // Livraisons récentes
  recentDeliveries: [
    {
      id: "1",
      date: "2024-07-09",
      supplier: "Fournisseur Kebab",
      items: [
        { name: "Kebab", quantity: 5, unit: "kg" }
      ],
      total: 150
    },
    {
      id: "2",
      date: "2024-07-08",
      supplier: "Fromitale",
      items: [
        { name: "Fromage râpé", quantity: 3, unit: "pièce" }
      ],
      total: 75
    },
    {
      id: "3",
      date: "2024-07-07",
      supplier: "Marjan",
      items: [
        { name: "Salade", quantity: 2000, unit: "g" },
        { name: "Tomate", quantity: 2, unit: "kg" },
        { name: "Oignons", quantity: 2, unit: "kg" }
      ],
      total: 50
    }
  ],
  
  // Commandes en attente
  pendingOrders: [
    {
      id: "1",
      date: "2024-07-10",
      supplier: "Boulangerie Locale",
      items: [
        { name: "Pain Pita", quantity: 100, unit: "pièce" }
      ],
      status: "En attente",
      total: 107
    },
    {
      id: "2",
      date: "2024-07-11",
      supplier: "Hotpack",
      items: [
        { name: "Packaging Kebab", quantity: 200, unit: "pièce" }
      ],
      status: "Confirmée",
      total: 50
    }
  ],
  
  // Ingrédients
  ingredients: [
    {
      id: "1",
      name: "Kebab",
      category: "Viandes",
      unit: "kg",
      costPerUnit: 30,
      quantity: 10,
      minQuantity: 5,
      supplier: "Fournisseur Kebab",
      supplierReference: "KEB-01"
    },
    {
      id: "2",
      name: "Fromage râpé",
      category: "Produits laitiers",
      unit: "pièce",
      costPerUnit: 25,
      quantity: 5,
      minQuantity: 2,
      supplier: "Fromitale",
      supplierReference: "FR-01"
    },
    {
      id: "3",
      name: "Salade",
      category: "Légumes",
      unit: "g",
      costPerUnit: 5,
      quantity: 3300,
      minQuantity: 1000,
      supplier: "Marjan",
      supplierReference: ""
    },
    {
      id: "4",
      name: "Tomate",
      category: "Légumes",
      unit: "kg",
      costPerUnit: 10,
      quantity: 3,
      minQuantity: 1,
      supplier: "Marjan",
      supplierReference: ""
    },
    {
      id: "5",
      name: "Oignons",
      category: "Légumes",
      unit: "kg",
      costPerUnit: 10,
      quantity: 3,
      minQuantity: 1,
      supplier: "Marjan",
      supplierReference: ""
    },
    {
      id: "6",
      name: "Cornichons",
      category: "Légumes",
      unit: "pièce",
      costPerUnit: 30,
      quantity: 10,
      minQuantity: 3,
      supplier: "Marjan",
      supplierReference: "COR-01"
    },
    {
      id: "7",
      name: "Sauce Pita Maison",
      category: "Positif",
      unit: "l",
      costPerUnit: 40,
      quantity: 5,
      minQuantity: 2,
      supplier: "Maison",
      supplierReference: "SAUCE-01"
    },
    {
      id: "8",
      name: "Pain Pita",
      category: "Produits secs",
      unit: "pièce",
      costPerUnit: 1.07,
      quantity: 50,
      minQuantity: 20,
      supplier: "Boulangerie Locale",
      supplierReference: "PITA-01"
    },
    {
      id: "9",
      name: "Packaging Kebab",
      category: "Non Alimentaire",
      unit: "pièce",
      costPerUnit: 0.25,
      quantity: 150,
      minQuantity: 50,
      supplier: "Hotpack",
      supplierReference: "PKG-01"
    }
  ],
  
  // Recettes
  recipes: [
    {
      id: "1",
      name: "Pita Kebab",
      category: "Kebabs",
      sellingPrice: 40,
      ingredients: [
        { ingredientId: "1", name: "Kebab", quantity: 0.1, unit: "kg" },
        { ingredientId: "2", name: "Fromage râpé", quantity: 0.05, unit: "pièce" },
        { ingredientId: "3", name: "Salade", quantity: 30, unit: "g" },
        { ingredientId: "4", name: "Tomate", quantity: 0.05, unit: "kg" },
        { ingredientId: "5", name: "Oignons", quantity: 0.03, unit: "kg" },
        { ingredientId: "6", name: "Cornichons", quantity: 3, unit: "pièce" },
        { ingredientId: "7", name: "Sauce Pita Maison", quantity: 0.01, unit: "l" },
        { ingredientId: "8", name: "Pain Pita", quantity: 1, unit: "pièce" },
        { ingredientId: "9", name: "Packaging Kebab", quantity: 1, unit: "pièce" }
      ]
    },
    {
      id: "2",
      name: "Assiette Kebab",
      category: "Kebabs",
      sellingPrice: 50,
      ingredients: [
        { ingredientId: "1", name: "Kebab", quantity: 0.15, unit: "kg" },
        { ingredientId: "2", name: "Fromage râpé", quantity: 0.1, unit: "pièce" },
        { ingredientId: "3", name: "Salade", quantity: 50, unit: "g" },
        { ingredientId: "4", name: "Tomate", quantity: 0.1, unit: "kg" },
        { ingredientId: "5", name: "Oignons", quantity: 0.05, unit: "kg" },
        { ingredientId: "6", name: "Cornichons", quantity: 5, unit: "pièce" },
        { ingredientId: "7", name: "Sauce Pita Maison", quantity: 0.02, unit: "l" },
        { ingredientId: "9", name: "Packaging Kebab", quantity: 1, unit: "pièce" }
      ]
    }
  ],
  
  // Fournisseurs
  suppliers: [
    {
      id: "1",
      name: "Fournisseur Kebab",
      contactName: "Jean Dupont",
      phone: "06 12 34 56 78",
      email: "contact@fournisseur-kebab.com",
      address: "123 Rue de la Viande, 75001 Paris"
    },
    {
      id: "2",
      name: "Fromitale",
      contactName: "Marie Martin",
      phone: "06 98 76 54 32",
      email: "contact@fromitale.com",
      address: "456 Avenue du Fromage, 69002 Lyon"
    },
    {
      id: "3",
      name: "Marjan",
      contactName: "Ahmed Benali",
      phone: "06 11 22 33 44",
      email: "contact@marjan.com",
      address: "789 Boulevard des Légumes, 13001 Marseille"
    },
    {
      id: "4",
      name: "Boulangerie Locale",
      contactName: "Sophie Petit",
      phone: "06 55 44 33 22",
      email: "contact@boulangerie-locale.com",
      address: "10 Rue du Pain, 75015 Paris"
    },
    {
      id: "5",
      name: "Hotpack",
      contactName: "Thomas Leroy",
      phone: "06 99 88 77 66",
      email: "contact@hotpack.com",
      address: "321 Rue de l'Emballage, 59000 Lille"
    }
  ],
  
  // Zones d'inventaire (conditionnement)
  zones: [
    { id: "1", name: "Positif", description: "Chambre froide positive", temperatureRange: "0°C à 4°C" },
    { id: "2", name: "Négatif", description: "Chambre froide négative", temperatureRange: "-18°C à -22°C" },
    { id: "3", name: "Boissons", description: "Zone de stockage des boissons", temperatureRange: "10°C à 15°C" },
    { id: "4", name: "Produits secs", description: "Zone de stockage des produits secs", temperatureRange: "Température ambiante" },
    { id: "5", name: "Non Alimentaire", description: "Zone de stockage des produits non alimentaires", temperatureRange: "Température ambiante" }
  ],
  
  // Catégories d'ingrédients
  categories: [
    "Tous",
    "Viandes",
    "Poulets",
    "Légumes",
    "Fruits",
    "Boissons",
    "Produits laitiers",
    "Produits secs",
    "Non Alimentaire"
  ]
};