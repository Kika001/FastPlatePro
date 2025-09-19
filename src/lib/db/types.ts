import { InferSelectModel, InferInsertModel } from 'drizzle-orm'
import {
  users,
  locations,
  ingredients,
  products,
  productCategories,
  salesTransactions,
  salesTransactionItems,
  kitchenOrders,
  kitchenOrderItems,
  recipeItems,
  stockEntries,
  stockCounts,
  stockCountItems,
  suppliers,
  purchaseOrders,
  purchaseOrderItems,
  employees,
  timeEntries,
  shifts,
  leaveRequests,
  payrollBatches,
  tasks,
  temperatureLogs,
  cleaningLogs,
} from './schema'

// Export select types (what you get when querying)
export type User = InferSelectModel<typeof users>
export type Location = InferSelectModel<typeof locations>
export type Ingredient = InferSelectModel<typeof ingredients>
export type Product = InferSelectModel<typeof products>
export type ProductCategory = InferSelectModel<typeof productCategories>
export type SalesTransaction = InferSelectModel<typeof salesTransactions>
export type SalesTransactionItem = InferSelectModel<typeof salesTransactionItems>
export type KitchenOrder = InferSelectModel<typeof kitchenOrders>
export type KitchenOrderItem = InferSelectModel<typeof kitchenOrderItems>
export type RecipeItem = InferSelectModel<typeof recipeItems>
export type StockEntry = InferSelectModel<typeof stockEntries>
export type StockCount = InferSelectModel<typeof stockCounts>
export type StockCountItem = InferSelectModel<typeof stockCountItems>
export type Supplier = InferSelectModel<typeof suppliers>
export type PurchaseOrder = InferSelectModel<typeof purchaseOrders>
export type PurchaseOrderItem = InferSelectModel<typeof purchaseOrderItems>
export type Employee = InferSelectModel<typeof employees>
export type TimeEntry = InferSelectModel<typeof timeEntries>
export type Shift = InferSelectModel<typeof shifts>
export type LeaveRequest = InferSelectModel<typeof leaveRequests>
export type PayrollBatch = InferSelectModel<typeof payrollBatches>
export type Task = InferSelectModel<typeof tasks>
export type TemperatureLog = InferSelectModel<typeof temperatureLogs>
export type CleaningLog = InferSelectModel<typeof cleaningLogs>

// Export insert types (what you need when inserting)
export type InsertUser = InferInsertModel<typeof users>
export type InsertLocation = InferInsertModel<typeof locations>
export type InsertIngredient = InferInsertModel<typeof ingredients>
export type InsertProduct = InferInsertModel<typeof products>
export type InsertProductCategory = InferInsertModel<typeof productCategories>
export type InsertSalesTransaction = InferInsertModel<typeof salesTransactions>
export type InsertSalesTransactionItem = InferInsertModel<typeof salesTransactionItems>
export type InsertKitchenOrder = InferInsertModel<typeof kitchenOrders>
export type InsertKitchenOrderItem = InferInsertModel<typeof kitchenOrderItems>
export type InsertRecipeItem = InferInsertModel<typeof recipeItems>
export type InsertStockEntry = InferInsertModel<typeof stockEntries>
export type InsertStockCount = InferInsertModel<typeof stockCounts>
export type InsertStockCountItem = InferInsertModel<typeof stockCountItems>
export type InsertSupplier = InferInsertModel<typeof suppliers>
export type InsertPurchaseOrder = InferInsertModel<typeof purchaseOrders>
export type InsertPurchaseOrderItem = InferInsertModel<typeof purchaseOrderItems>
export type InsertEmployee = InferInsertModel<typeof employees>
export type InsertTimeEntry = InferInsertModel<typeof timeEntries>
export type InsertShift = InferInsertModel<typeof shifts>
export type InsertLeaveRequest = InferInsertModel<typeof leaveRequests>
export type InsertPayrollBatch = InferInsertModel<typeof payrollBatches>
export type InsertTask = InferInsertModel<typeof tasks>
export type InsertTemperatureLog = InferInsertModel<typeof temperatureLogs>
export type InsertCleaningLog = InferInsertModel<typeof cleaningLogs>

// Common types
export type UserRole = 'admin' | 'manager' | 'chef' | 'cashier' | 'employee'
export type UnitOfMeasure = 'mg' | 'kg' | 'ml' | 'l' | 'pièce'
export type PaymentMethod = 'cash' | 'card' | 'other'
export type KitchenOrderStatus = 'pending' | 'preparing' | 'ready'
export type PurchaseOrderStatus = 'draft' | 'ordered' | 'received' | 'cancelled'
export type LeaveRequestStatus = 'pending' | 'approved' | 'rejected'
export type PayrollBatchStatus = 'pending' | 'generated' | 'paid'
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled'
export type ContractType = 'full_time' | 'part_time' | 'temporary' | 'freelance'

// Extended types for common queries
export type ProductWithCategory = Product & {
  category: ProductCategory | null
}

export type IngredientWithStock = Ingredient & {
  stock_entries?: StockEntry[]
  low_stock?: boolean
}

export type RecipeWithIngredients = Product & {
  recipe_items: (RecipeItem & {
    ingredient: Ingredient
  })[]
  total_cost?: number
  profit_margin?: number
}

export type EmployeeWithUser = Employee & {
  user: User
}

export type SalesTransactionWithItems = SalesTransaction & {
  items: (SalesTransactionItem & {
    product: Product
  })[]
  user: User
  location: Location
}

export type KitchenOrderWithItems = KitchenOrder & {
  items: KitchenOrderItem[]
  transaction: SalesTransaction
}

// Utility function to format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
  }).format(amount)
}

// Utility function to format date
export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj)
}