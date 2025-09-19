import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import {
  locations,
  suppliers,
  ingredients,
  productCategories,
  products,
  recipeItems,
  unitOfMeasureEnum // Import the enum for type safety
} from '@/lib/db/schema';
import { InferInsertModel } from 'drizzle-orm';
import { realInventoryData } from '@/lib/db/real-inventory-data';
import dotenv from 'dotenv';
import { eq, and } from 'drizzle-orm';

dotenv.config({ path: '.env.local' });

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function seedInventory() {
  try {
    console.log('🌱 Seeding inventory data...');

    // --- 1. Ensure Default Location Exists ---
    let defaultLocationId: number;
    const existingLocation = await db.select().from(locations).where(eq(locations.id, 1)).limit(1);

    if (existingLocation.length > 0) {
      defaultLocationId = existingLocation[0].id;
      console.log(`✅ Using existing default location with ID: ${defaultLocationId}`);
    } else {
      const [newLocation] = await db.insert(locations).values({
        name: 'Main Location',
        address: '123 Main St, Anytown',
      }).returning({ id: locations.id });

      if (!newLocation) throw new Error('Failed to create default location');
      defaultLocationId = newLocation.id;
      console.log(`✅ Created default location with ID: ${defaultLocationId}`);
    }

    // --- 2. Insert Product Categories ---
    const categoryNameToId = new Map<string, number>();
    for (const categoryName of realInventoryData.categories) {
      const [insertedCategory] = await db.insert(productCategories).values({
        name: categoryName,
        location_id: defaultLocationId,
        display_order: 0,
      }).onConflictDoNothing({
        target: [productCategories.name, productCategories.location_id]
      }).returning({ id: productCategories.id, name: productCategories.name });

      if (insertedCategory) {
        categoryNameToId.set(insertedCategory.name, insertedCategory.id);
        console.log(` Added category: ${insertedCategory.name}`);
      } else {
        const existingCat = await db.select({ id: productCategories.id, name: productCategories.name })
          .from(productCategories)
          .where(and(eq(productCategories.name, categoryName), eq(productCategories.location_id, defaultLocationId)))
          .limit(1);

        if (existingCat.length > 0) {
          categoryNameToId.set(existingCat[0].name, existingCat[0].id);
          console.log(` Category already exists, using ID: ${existingCat[0].id} for ${existingCat[0].name}`);
        }
      }
    }
    console.log('✅ Product Categories seeded.');

    // --- 3. Insert Suppliers ---
    const supplierIdMap = new Map<string, number>();
    for (const supplierData of realInventoryData.suppliers) {
      const [insertedSupplier] = await db.insert(suppliers).values({
        name: supplierData.name,
        contact_info: `${supplierData.contactName || ''}, ${supplierData.phone || ''}, ${supplierData.email || ''}`,
        bank_details: '',
        location_id: defaultLocationId,
      }).onConflictDoNothing({
        target: [suppliers.name, suppliers.location_id]
      }).returning({ id: suppliers.id, name: suppliers.name });

      if (insertedSupplier) {
        supplierIdMap.set(supplierData.id, insertedSupplier.id);
        console.log(` Added supplier: ${insertedSupplier.name}`);
      } else {
        const existingSup = await db.select({ id: suppliers.id, name: suppliers.name })
          .from(suppliers)
          .where(and(eq(suppliers.name, supplierData.name), eq(suppliers.location_id, defaultLocationId)))
          .limit(1);

        if (existingSup.length > 0) {
          supplierIdMap.set(supplierData.id, existingSup[0].id);
          console.log(` Supplier already exists, using ID: ${existingSup[0].id} for ${existingSup[0].name}`);
        }
      }
    }
    console.log('✅ Suppliers seeded.');

    // --- Map des unités pour correspondre à l'enum ---
    const mapUnits: Record<string, string> = {
       g: 'g',
       mg: 'mg',
       kg: 'kg',
       l: 'l',
       ml: 'ml',
       piècec: 'pièce',
       pice: 'pc', // Dans vos données je vois parfois 'pice' mais dans enum 'piece'
    };

    // --- 4. Insert Ingredients ---
    const ingredientIdMap = new Map<string, number>();
    for (const ingredientData of realInventoryData.ingredients) {
      const mappedSupplierId = (() => {
        const supplier = realInventoryData.suppliers.find(s => s.name === ingredientData.supplier);
        return supplier ? supplierIdMap.get(supplier.id) : undefined;
      })();

      // Ici on utilise un nom différent pour éviter la redéclaration
      const ingredientUnit = mapUnits[ingredientData.unit] || ingredientData.unit;

      const [insertedIngredient] = await db.insert(ingredients).values({
        name: ingredientData.name,
        unit_of_measure: ingredientUnit as typeof unitOfMeasureEnum.enumValues[number],
        low_stock_threshold: ingredientData.minQuantity.toString(),
        current_stock: ingredientData.quantity.toString(),
        cost_per_unit: ingredientData.costPerUnit?.toString() || null,
        location_id: defaultLocationId,
        supplier_id: mappedSupplierId,
      } as InferInsertModel<typeof ingredients>).onConflictDoNothing({
        target: [ingredients.name, ingredients.location_id]
      }).returning({ id: ingredients.id, name: ingredients.name });

      if (insertedIngredient) {
        ingredientIdMap.set(ingredientData.id, insertedIngredient.id);
        console.log(` Added ingredient: ${insertedIngredient.name}`);
      } else {
        const existingIng = await db.select({ id: ingredients.id, name: ingredients.name })
          .from(ingredients)
          .where(and(eq(ingredients.name, ingredientData.name), eq(ingredients.location_id, defaultLocationId)))
          .limit(1);

        if (existingIng.length > 0) {
          ingredientIdMap.set(ingredientData.id, existingIng[0].id);
          console.log(` Ingredient already exists, using ID: ${existingIng[0].id} for ${existingIng[0].name}`);
        }
      }
    }
    console.log('✅ Ingredients seeded.');

    // --- 5. Insert Products (from Recipes) ---
    const productIdMap = new Map<string, number>();
    for (const recipeData of realInventoryData.recipes) {
      const mappedCategoryId = categoryNameToId.get(recipeData.category);

      const [insertedProduct] = await db.insert(products).values({
        name: recipeData.name,
        sale_price: recipeData.sellingPrice.toString(),
        image_url: null,
        category_id: mappedCategoryId,
        is_available_for_sale: true,
        is_recipe: true,
        display_order: 0,
        location_id: defaultLocationId,
        barcode: null,
      }).onConflictDoNothing({
        target: [products.name, products.location_id]
      }).returning({ id: products.id, name: products.name });

      if (insertedProduct) {
        productIdMap.set(recipeData.id, insertedProduct.id);
        console.log(` Added product: ${insertedProduct.name}`);
      } else {
        const existingProd = await db.select({ id: products.id, name: products.name })
          .from(products)
          .where(and(eq(products.name, recipeData.name), eq(products.location_id, defaultLocationId)))
          .limit(1);

        if (existingProd.length > 0) {
          productIdMap.set(recipeData.id, existingProd[0].id);
          console.log(` Product already exists, using ID: ${existingProd[0].id} for ${existingProd[0].name}`);
        }
      }
    }
    console.log('✅ Products seeded.');

    // --- 6. Insert Recipe Items ---
    for (const recipeData of realInventoryData.recipes) {
      const mappedProductId = productIdMap.get(recipeData.id);
      if (!mappedProductId) {
        console.warn(`Product ID not found for recipe: ${recipeData.name}`);
        continue;
      }
      for (const item of recipeData.ingredients) {
        const mappedIngredientId = ingredientIdMap.get(item.ingredientId);
        if (!mappedIngredientId) {
          console.warn(`Ingredient ID ${item.ingredientId} not found for recipe item in ${recipeData.name}`);
          continue;
        }

        // Variable renommée pour éviter conflit
        const recipeItemUnit = mapUnits[item.unit] || item.unit;

        await db.insert(recipeItems).values({
          product_id: mappedProductId,
          ingredient_id: mappedIngredientId,
          quantity: item.quantity.toString(),
          unit_of_measure: recipeItemUnit as typeof unitOfMeasureEnum.enumValues[number],
        }).onConflictDoNothing({
          target: [recipeItems.product_id, recipeItems.ingredient_id]
        });
      }
    }
    console.log('✅ Recipe Items seeded.');

    console.log('🎉 Inventory seeding complete!');
  } catch (error) {
    console.error('❌ Error during inventory seeding:', error);
    process.exit(1);
  } finally {
    // Connection closed automatiquement avec neon serverless
  }
}

seedInventory()
  .then(() => {
    console.log('Seed process completed successfully.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Seed process failed:', error);
    process.exit(1);
  });

export default seedInventory;
