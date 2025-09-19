// Données réelles d'inventaire formatées pour l'application
export const realInventoryData = {
  ingredients: [
    // Produits de Nutrisla Food
    { id: 1, name: "Chilis chees 1kg", stock: 0, unit: "Kg", minStock: 2, category: "Négatif", costPerUnit: 104, supplier: "Nutrisla Food", reference: "[S0037-1]090725-4191" },
    { id: 2, name: "Cheese (Mozarella) sticks 1kg", stock: 1, unit: "Kg", minStock: 2, category: "Négatif", costPerUnit: 104, supplier: "Nutrisla Food", reference: "[S0035-1]161226-4351" },
    { id: 3, name: "Poulet Crispy Tenders 1,5kg", stock: 0, unit: "Kg", minStock: 2, category: "Négatif", costPerUnit: 113, supplier: "Nutrisla Food", reference: "[00520]100525-2432100" },
    { id: 4, name: "Nuggets 800G", stock: 2, unit: "Kg", minStock: 2, category: "Négatif", costPerUnit: 55, supplier: "Nutrisla Food", reference: "[S0903]010625-2024-51-07" },
    { id: 5, name: "Cordon bleu 800G", stock: 1, unit: "Kg", minStock: 2, category: "Négatif", costPerUnit: 63, supplier: "Nutrisla Food", reference: "[S0902]010726-010325" },
    { id: 6, name: "Chili Thai 1L", stock: 1, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 48, supplier: "Nutrisla Food", reference: "[A0033]311025-4275" },
    { id: 7, name: "Samouri 1L", stock: 1, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 48, supplier: "Nutrisla Food", reference: "[A0062]300925-4269" },
    { id: 8, name: "Pain tacos 18PCS", stock: 32.5, unit: "unit", minStock: 10, category: "Produits secs", costPerUnit: 18, supplier: "Nutrisla Food", reference: "[A0007]230725-MRAM2-080-001F" },
    
    // Produits de Chawarma_Turk
    { id: 9, name: "Broche 1kg", stock: 0, unit: "kg", minStock: 2, category: "Négatif", costPerUnit: 49, supplier: "Chawarma_Turk", reference: "" },
    
    // Produits de Fripo Food
    { id: 10, name: "viande hachée 80 GR", stock: 7, unit: "Kg", minStock: 5, category: "Négatif", costPerUnit: 75, supplier: "Fripo Food", reference: "A22249" },
    { id: 11, name: "Biggy 5L", stock: 6, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 140, supplier: "Fripo Food", reference: "[0046]" },
    { id: 12, name: "Ketchup 2L Star", stock: 1, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 25, supplier: "Fripo Food", reference: "A24431" },
    { id: 13, name: "Mayonnaise 4,7kg", stock: 2, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 100, supplier: "Fripo Food", reference: "[0049]" },
    { id: 14, name: "Andalous 4,7kg", stock: 1, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 140, supplier: "Fripo Food", reference: "[0047]" },
    { id: 15, name: "Algérienne 4,7kg", stock: 2, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 140, supplier: "Fripo Food", reference: "[0045]" },
    { id: 16, name: "Barbecue 2KG", stock: 0, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 45, supplier: "Fripo Food", reference: "A23342" },
    { id: 17, name: "Frite Bladi 25kg", stock: 0, unit: "Kg", minStock: 25, category: "Positif", costPerUnit: 200, supplier: "Fripo Food", reference: "A231" },
    { id: 18, name: "Cheddar Slice 88p", stock: 2, unit: "unit", minStock: 2, category: "Positif", costPerUnit: 95, supplier: "Fripo Food", reference: "A22220" },
    { id: 19, name: "Créme fraiche 1L", stock: 4, unit: "L", minStock: 2, category: "Positif", costPerUnit: 27, supplier: "Fripo Food", reference: "[0077]" },
    { id: 20, name: "Pailles enveloppées (paquet)", stock: 0, unit: "unit", minStock: 5, category: "Non Alimentaire", costPerUnit: 10, supplier: "Fripo Food", reference: "A21128" },
    { id: 21, name: "Serviettes (paquet)", stock: 25, unit: "unit", minStock: 10, category: "Non Alimentaire", costPerUnit: 4.5, supplier: "Fripo Food", reference: "A24454" },
    { id: 22, name: "Pote de sauces 100PCS", stock: 6, unit: "unit", minStock: 3, category: "Non Alimentaire", costPerUnit: 10, supplier: "Fripo Food", reference: "A21117" },
    
    // Produits de Fournisseur Poulet
    { id: 23, name: "Blanc Poulet", stock: 5, unit: "Kg", minStock: 3, category: "Positif", costPerUnit: 53, supplier: "Fournisseur Poulet", reference: "" },
    
    // Produits de Société Centrale des Boissons Gaz
    { id: 24, name: "Coca-cola", stock: 20, unit: "unit", minStock: 10, category: "Boissons", costPerUnit: 2.63, supplier: "Société Centrale des Boissons Gaz", reference: "1069" },
    { id: 25, name: "Fanta", stock: 11, unit: "unit", minStock: 10, category: "Boissons", costPerUnit: 2.63, supplier: "Société Centrale des Boissons Gaz", reference: "3069" },
    { id: 26, name: "Fanta lemon", stock: 4, unit: "unit", minStock: 5, category: "Boissons", costPerUnit: 2.63, supplier: "Société Centrale des Boissons Gaz", reference: "3169" },
    { id: 27, name: "Pomes", stock: 3, unit: "unit", minStock: 5, category: "Boissons", costPerUnit: 4.47, supplier: "Société Centrale des Boissons Gaz", reference: "7625" },
    { id: 28, name: "Sprite", stock: 10, unit: "unit", minStock: 10, category: "Boissons", costPerUnit: 2.63, supplier: "Société Centrale des Boissons Gaz", reference: "2069" },
    { id: 29, name: "Hawai", stock: 1, unit: "unit", minStock: 5, category: "Boissons", costPerUnit: 3.08, supplier: "Société Centrale des Boissons Gaz", reference: "6069" },
    { id: 30, name: "Coca zero", stock: 7, unit: "unit", minStock: 5, category: "Boissons", costPerUnit: 4.02, supplier: "Société Centrale des Boissons Gaz", reference: "1532" },
    
    // Produits de Atacadao
    { id: 31, name: "Oulmas 33cl", stock: 0, unit: "unit", minStock: 5, category: "Boissons", costPerUnit: 3.16, supplier: "Atacadao", reference: "611000000000" },
    { id: 32, name: "Sidi ALI 50cl", stock: 4, unit: "unit", minStock: 5, category: "Boissons", costPerUnit: 2.57, supplier: "Atacadao", reference: "611000000000" },
    { id: 33, name: "Fromage bl Sandwish", stock: 18, unit: "unit", minStock: 5, category: "Positif", costPerUnit: 24, supplier: "Atacadao", reference: "unit" },
    { id: 34, name: "Fromage cheddar", stock: 18, unit: "unit", minStock: 5, category: "Positif", costPerUnit: 24, supplier: "Atacadao", reference: "unit" },
    { id: 35, name: "Farine (AMGALITA/KENZ) 5Kg", stock: 18, unit: "Kg", minStock: 10, category: "Positif", costPerUnit: 21.3, supplier: "Atacadao", reference: "611000000000" },
    { id: 36, name: "Huile de table 1L", stock: 0, unit: "L", minStock: 5, category: "Produits secs", costPerUnit: 85, supplier: "Atacadao", reference: "611000000000" },
    { id: 37, name: "Huile de friture 5L cristal pro", stock: 0, unit: "L", minStock: 10, category: "Produits secs", costPerUnit: 77, supplier: "Atacadao", reference: "611000000000" },
    { id: 38, name: "Ail poudre", stock: 1, unit: "g", minStock: 500, category: "Produits secs", costPerUnit: 18, supplier: "Atacadao", reference: "" },
    { id: 39, name: "Epices CurryGaya 100g", stock: 0, unit: "g", minStock: 200, category: "Produits secs", costPerUnit: 12.8, supplier: "Atacadao", reference: "611000000000" },
    { id: 40, name: "Sucre 2kg", stock: 0, unit: "g", minStock: 2000, category: "Produits secs", costPerUnit: 7.3, supplier: "Atacadao", reference: "611000000000" },
    { id: 41, name: "Sel Normal 1kg", stock: 0, unit: "g", minStock: 1000, category: "Produits secs", costPerUnit: 2, supplier: "Atacadao", reference: "" },
    { id: 42, name: "Levure Ideal 10 PCS", stock: 0, unit: "unit", minStock: 5, category: "Produits secs", costPerUnit: 5, supplier: "Atacadao", reference: "611000000000" },
    { id: 43, name: "Levure Chimique 100G", stock: 0, unit: "g", minStock: 100, category: "Produits secs", costPerUnit: 6.6, supplier: "Atacadao", reference: "692000000000" },
    { id: 44, name: "Oni liquid 3L", stock: 1, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 30, supplier: "Atacadao", reference: "" },
    { id: 45, name: "Sani croix", stock: 1, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 20, supplier: "Atacadao", reference: "" },
    { id: 46, name: "PQ (12 rouleaux)", stock: 0, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 16, supplier: "Atacadao", reference: "611000000000" },
    { id: 47, name: "sacs poubelles 10PCS", stock: 0, unit: "unit", minStock: 2, category: "Non Alimentaire", costPerUnit: 25, supplier: "Atacadao", reference: "611000000000" },
    
    // Produits de Tiralicio
    { id: 48, name: "Tiramisu Nutela", stock: 0, unit: "unit", minStock: 2, category: "Négatif", costPerUnit: 11, supplier: "Tiralicio", reference: "25041023" },
    { id: 49, name: "Tiramisu Oreo", stock: 6, unit: "unit", minStock: 2, category: "Négatif", costPerUnit: 11, supplier: "Tiralicio", reference: "" },
    { id: 50, name: "Tiramisu Fraise", stock: 2, unit: "unit", minStock: 2, category: "Négatif", costPerUnit: 11, supplier: "Tiralicio", reference: "" },
    { id: 51, name: "Tiramisu Speculos", stock: 1, unit: "unit", minStock: 2, category: "Négatif", costPerUnit: 11, supplier: "Tiralicio", reference: "" },
    
    // Produits de Marjan
    { id: 52, name: "Laitue", stock: 0, unit: "g", minStock: 1000, category: "Positif", costPerUnit: 7, supplier: "Marjan", reference: "" },
    { id: 53, name: "Tomate", stock: 0, unit: "g", minStock: 1000, category: "Positif", costPerUnit: 12, supplier: "Marjan", reference: "" },
    { id: 54, name: "Onion", stock: 0, unit: "g", minStock: 1000, category: "Positif", costPerUnit: 12, supplier: "Marjan", reference: "" },
    { id: 55, name: "Ciboulette", stock: 0, unit: "g", minStock: 500, category: "Positif", costPerUnit: 12, supplier: "Marjan", reference: "" },
    { id: 56, name: "Coriandre", stock: 0, unit: "g", minStock: 500, category: "Positif", costPerUnit: 5, supplier: "Marjan", reference: "" },
    { id: 57, name: "Cornichon", stock: 0, unit: "g", minStock: 500, category: "Positif", costPerUnit: 70, supplier: "Marjan", reference: "" },
    { id: 58, name: "Ail", stock: 0, unit: "g", minStock: 500, category: "Positif", costPerUnit: 80, supplier: "Marjan", reference: "" },
    { id: 59, name: "Persil", stock: 0, unit: "g", minStock: 500, category: "Positif", costPerUnit: 0, supplier: "Marjan", reference: "" },
    
    // Produits de Marjen
    { id: 60, name: "Cocombre", stock: 0, unit: "g", minStock: 1000, category: "Positif", costPerUnit: 6, supplier: "Marjen", reference: "" },
    
    // Produits de Golden Potato
    { id: 61, name: "Frite 40kg", stock: 10, unit: "Kg", minStock: 20, category: "Positif", costPerUnit: 400, supplier: "Golden Potato", reference: "300" },
    { id: 62, name: "Sacs Kraft 200PCS", stock: 0, unit: "unit", minStock: 100, category: "Non Alimentaire", costPerUnit: 210, supplier: "Golden Potato", reference: "" },
    
    // Produits de Fromitale
    { id: 63, name: "Yaghourt 5kg", stock: 0, unit: "Kg", minStock: 5, category: "Positif", costPerUnit: 82, supplier: "Fromitale", reference: "PF0109" },
    
    // Produits de Epicerie
    { id: 64, name: "Bicarbonate", stock: 1, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 6, supplier: "Epicerie", reference: "" },
    
    // Produits de jawad swika
    { id: 65, name: "Epices", stock: 0, unit: "g", minStock: 500, category: "Produits secs", costPerUnit: 120, supplier: "jawad swika", reference: "500" },
    
    // Produits de Hotpack
    { id: 66, name: "Sacs Fond Carré Craft Brun 250 PCS", stock: 200, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 300, supplier: "Hotpack", reference: "A21208" },
    { id: 67, name: "Cuillère à Soupe 50PCS", stock: 0, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 5.24, supplier: "Hotpack", reference: "PVTemara/07964" },
    { id: 68, name: "Fourchettes 50PCS", stock: 0, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 5.56, supplier: "Hotpack", reference: "PVTemara/07964" },
    { id: 69, name: "Barquette 2comp isotherme", stock: 100, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 0, supplier: "Hotpack", reference: "" },
    { id: 70, name: "Barquette Bento Large Kraft x50", stock: 0, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 36.8, supplier: "Hotpack", reference: "PVTemara/07507" },
    { id: 71, name: "Rouleau Aluminium 30cm", stock: 0, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 73.9, supplier: "Hotpack", reference: "" },
    { id: 72, name: "Charlottes 100P", stock: 1, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 21.8, supplier: "Hotpack", reference: "PVTemara/07964" },
    
    // Produits de rabat patisse
    { id: 73, name: "Barquette 1comp isotherme HP10 125PCS", stock: 100, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 163, supplier: "rabat patisse", reference: "1181" },
    
    // Produits de Selecqtial
    { id: 74, name: "Barquette aluminium Cake R54 x 125", stock: 30, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 96, supplier: "Selecqtial", reference: "[008367]" },
    { id: 75, name: "Barquette aluminium 250G (R56 CAKE)", stock: 0, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 1.8, supplier: "Selecqtial", reference: "800000000000" },
    { id: 76, name: "Barquette aluminium 500G", stock: 0, unit: "unit", minStock: 50, category: "Non Alimentaire", costPerUnit: 2, supplier: "Selecqtial", reference: "" },
    { id: 77, name: "Boite Burger Large 25", stock: 0, unit: "unit", minStock: 25, category: "Non Alimentaire", costPerUnit: 41.5, supplier: "Selecqtial", reference: "111990" },
    { id: 78, name: "Papier sandwich / tacos 1000Pcs", stock: 1, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 115, supplier: "Selecqtial", reference: "PAPIER_SAND" },
    { id: 79, name: "Selophane", stock: 2, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 40, supplier: "Selecqtial", reference: "" },
    { id: 80, name: "Sachet frite 100P", stock: 3, unit: "unit", minStock: 2, category: "Non Alimentaire", costPerUnit: 4, supplier: "Selecqtial", reference: "BLANC10/3/12" },
    { id: 81, name: "Film Alimentaire Safiya 30cm 900gr", stock: 0, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 35, supplier: "Selecqtial", reference: "869000000000" },
    
    // Produits de Winxo Butagaz
    { id: 82, name: "Gaz", stock: 0, unit: "unit", minStock: 2, category: "Non Alimentaire", costPerUnit: 52, supplier: "Winxo Butagaz", reference: "" },
    
    // Produits de Rabat comptior
    { id: 83, name: "GANT 100P", stock: 0, unit: "unit", minStock: 1, category: "Non Alimentaire", costPerUnit: 68, supplier: "Rabat comptior", reference: "" },
    { id: 84, name: "Rouleaux imp caisse", stock: 3, unit: "unit", minStock: 5, category: "Non Alimentaire", costPerUnit: 13, supplier: "Rabat comptior", reference: "" },
    { id: 85, name: "Rouleaux imp glovo", stock: 1, unit: "unit", minStock: 2, category: "Non Alimentaire", costPerUnit: 8, supplier: "Rabat comptior", reference: "" },
    
    // Produits sans fournisseur
    { id: 86, name: "Pain Pita", stock: 50, unit: "pièce", minStock: 20, category: "Produits secs", costPerUnit: 1.07, supplier: "Boulangerie Locale", reference: "PITA-01" },
    { id: 87, name: "Pain Cheese Naan", stock: 0, unit: "unit", minStock: 10, category: "Produits secs", costPerUnit: 0, supplier: "", reference: "" },
    { id: 88, name: "Sauce Pita Maison", stock: 5, unit: "l", minStock: 2, category: "Positif", costPerUnit: 40, supplier: "Maison", reference: "SAUCE-01" },
    { id: 89, name: "Kebab", stock: 10, unit: "kg", minStock: 5, category: "Viandes", costPerUnit: 30, supplier: "Fournisseur Kebab", reference: "KEB-01" },
    { id: 90, name: "Fromage râpé", stock: 5, unit: "pièce", minStock: 2, category: "Produits laitiers", costPerUnit: 25, supplier: "Fromitale", reference: "FR-01" },
    { id: 91, name: "Cornichons", stock: 10, unit: "pièce", minStock: 3, category: "Légumes", costPerUnit: 30, supplier: "Marjan", reference: "COR-01" },
    { id: 92, name: "Packaging Kebab", stock: 150, unit: "pièce", minStock: 50, category: "Non Alimentaire", costPerUnit: 50, supplier: "Hotpack", reference: "PKG-01" }
  ],
  
  // Catégories extraites des données réelles
  categories: ["Tous", "Positif", "Négatif", "Boissons", "Produits secs", "Non Alimentaire", "Viandes", "Légumes", "Produits laitiers"],
  
  // Fournisseurs extraits des données réelles
  suppliers: [
    "Nutrisla Food", "Chawarma_Turk", "Fripo Food", "Fournisseur Poulet", 
    "Société Centrale des Boissons Gaz", "Atacadao", "Tiralicio", "Marjan", 
    "Marjen", "Golden Potato", "Fromitale", "Epicerie", "jawad swika", 
    "Hotpack", "rabat patisse", "Selecqtial", "Winxo Butagaz", "Rabat comptior",
    "Boulangerie Locale", "Maison", "Fournisseur Kebab"
  ],
  
  // Conserver les livraisons récentes et commandes en attente fictives
  recentDeliveries: [
    { 
      id: 1, 
      date: "28/06/2025", 
      supplier: "Nutrisla Food", 
      items: [
        { name: "Farine de blé", quantity: 25, unit: "kg" },
        { name: "Sucre", quantity: 10, unit: "kg" },
        { name: "Levure", quantity: 2, unit: "kg" }
      ], 
      status: "Reçue",
      total: 1250.75
    },
    { 
      id: 2, 
      date: "25/06/2025", 
      supplier: "Fripo Food", 
      items: [
        { name: "Huile d'olive", quantity: 5, unit: "L" },
        { name: "Sel", quantity: 3, unit: "kg" },
        { name: "Poivre", quantity: 1, unit: "kg" }
      ], 
      status: "Reçue",
      total: 875.50
    },
    { 
      id: 3, 
      date: "22/06/2025", 
      supplier: "Société Centrale des Boissons Gaz", 
      items: [
        { name: "Eau minérale", quantity: 50, unit: "L" },
        { name: "Soda", quantity: 30, unit: "L" },
        { name: "Jus de fruits", quantity: 20, unit: "L" }
      ], 
      status: "Reçue",
      total: 1450.25
    },
  ],
  pendingOrders: [
    { 
      id: 101, 
      date: "30/06/2025", 
      supplier: "Atacadao", 
      items: [
        { name: "Tomates", quantity: 10, unit: "kg" },
        { name: "Oignons", quantity: 5, unit: "kg" },
        { name: "Ail", quantity: 2, unit: "kg" }
      ], 
      status: "En attente",
      total: 650.00
    },
    { 
      id: 102, 
      date: "01/07/2025", 
      supplier: "Hotpack", 
      items: [
        { name: "Emballages", quantity: 200, unit: "pcs" },
        { name: "Serviettes", quantity: 500, unit: "pcs" },
        { name: "Sacs", quantity: 100, unit: "pcs" }
      ], 
      status: "Confirmée",
      total: 925.75
    },
  ],
  
  // Recettes fictives adaptées aux ingrédients réels
  recipes: [
    {
      id: 1,
      name: "Pita Kebab",
      category: "Kebabs",
      sellingPrice: 40.00,
      ingredients: [
        { ingredientId: 89, quantity: 0.1, unit: "kg" }, // Kebab
        { ingredientId: 90, quantity: 1, unit: "pièce" }, // Fromage râpé
        { ingredientId: 52, quantity: 3.3, unit: "g" }, // Laitue (Salade)
        { ingredientId: 53, quantity: 1, unit: "kg" }, // Tomate
        { ingredientId: 54, quantity: 1, unit: "kg" }, // Oignons
        { ingredientId: 91, quantity: 3, unit: "pièce" }, // Cornichons
        { ingredientId: 88, quantity: 0.01, unit: "l" }, // Sauce Pita Maison
        { ingredientId: 92, quantity: 1, unit: "pièce" }, // Packaging Kebab
        { ingredientId: 86, quantity: 1, unit: "pièce" }, // Pain Pita
      ]
    },
    {
      id: 2,
      name: "Burger Classique",
      category: "Burgers",
      sellingPrice: 45.00,
      ingredients: [
        { ingredientId: 10, quantity: 1, unit: "pièce" }, // viande hachée
        { ingredientId: 18, quantity: 2, unit: "tranche" }, // Cheddar Slice
        { ingredientId: 52, quantity: 20, unit: "g" }, // Laitue
        { ingredientId: 53, quantity: 30, unit: "g" }, // Tomate
        { ingredientId: 13, quantity: 10, unit: "g" }, // Mayonnaise
      ]
    },
    {
      id: 2,
      name: "Frites Maison",
      category: "Accompagnements",
      sellingPrice: 15.00,
      ingredients: [
        { ingredientId: 61, quantity: 0.2, unit: "kg" }, // Frite 40kg
        { ingredientId: 37, quantity: 0.05, unit: "l" }, // Huile de friture
      ]
    },
    {
      id: 3,
      name: "Burger Poulet",
      category: "Burgers",
      sellingPrice: 50.00,
      ingredients: [
        { ingredientId: 23, quantity: 0.15, unit: "kg" }, // Blanc Poulet
        { ingredientId: 18, quantity: 1, unit: "tranche" }, // Cheddar Slice
        { ingredientId: 52, quantity: 20, unit: "g" }, // Laitue
        { ingredientId: 53, quantity: 30, unit: "g" }, // Tomate
        { ingredientId: 13, quantity: 10, unit: "g" }, // Mayonnaise
      ]
    },
    {
      id: 4,
      name: "Tacos",
      category: "Tacos",
      sellingPrice: 40.00,
      ingredients: [
        { ingredientId: 8, quantity: 1, unit: "pièce" }, // Pain tacos
        { ingredientId: 10, quantity: 0.1, unit: "kg" }, // viande hachée
        { ingredientId: 61, quantity: 0.1, unit: "kg" }, // Frite 40kg
        { ingredientId: 14, quantity: 20, unit: "g" }, // Sauce Andalous
      ]
    }
  ],
  recipeCategories: ["Tous", "Burgers", "Tacos", "Kebabs", "Accompagnements", "Desserts", "Boissons"]
};