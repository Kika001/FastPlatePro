import {
  timestamp,
  pgTable,
  pgEnum,
  text,
  primaryKey,
  integer,
  boolean,
  serial,
  varchar,
  decimal,
  date,
} from "drizzle-orm/pg-core";
import type { AdapterAccountType } from "next-auth/adapters";
import { relations } from "drizzle-orm";

 // Define enums for the database
  export const userRoleEnum = pgEnum('user_role', ['admin', 'manager', 'chef', 'cashier', 'employee'])
  export const unitOfMeasureEnum = pgEnum('unit_of_measure', ['mg', 'kg', 'ml', 'l', 'pièce'])
  export const paymentMethodEnum = pgEnum('payment_method', ['cash', 'card', 'mobile_payment', 'other'])
  export const kitchenOrderStatusEnum = pgEnum('kitchen_order_status', ['pending', 'preparing', 'ready'])
  export const purchaseOrderStatusEnum = pgEnum('purchase_order_status', ['draft', 'ordered', 'received', 'cancelled'])
  export const leaveRequestStatusEnum = pgEnum('leave_request_status', ['pending', 'approved', 'rejected'])
  export const payrollBatchStatusEnum = pgEnum('payroll_batch_status', ['pending', 'generated', 'paid'])
  export const taskStatusEnum = pgEnum('task_status', ['pending', 'in_progress', 'completed', 'cancelled'])
  export const contractTypeEnum = pgEnum('contract_type', ['full_time', 'part_time', 'temporary', 'freelance'])
  
export const users = pgTable("user", {
  id: text("id")
  .primaryKey()
  .$defaultFn(() => crypto.randomUUID()),
  full_name: text("full_name"),
  username: text("username"),
  email: text("email").unique().notNull(),
  password: text("password"),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  role: userRoleEnum("role").default('manager').notNull(),
  image: text("image"),
  is_active: boolean("is_active").default(true).notNull(),
  resetToken: text("resetToken"),
  resetTokenExpiry: timestamp("resetTokenExpiry"),
  created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
      {
        compoundKey: primaryKey({
          columns: [account.provider, account.providerAccountId],
        }),
      },
    ]
);

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").notNull().primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (verificationToken) => [
      {
        compositePk: primaryKey({
          columns: [verificationToken.identifier, verificationToken.token],
        }),
      },
    ]
);

export const authenticators = pgTable(
    "authenticator",
    {
      credentialID: text("credentialID").notNull().unique(),
      userId: text("userId")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
      providerAccountId: text("providerAccountId").notNull(),
      credentialPublicKey: text("credentialPublicKey").notNull(),
      counter: integer("counter").notNull(),
      credentialDeviceType: text("credentialDeviceType").notNull(),
      credentialBackedUp: boolean("credentialBackedUp").notNull(),
      transports: text("transports"),
    },
    (authenticator) => [
      {
        compositePK: primaryKey({
          columns: [authenticator.userId, authenticator.credentialID],
        }),
      },
    ]
  )

export const themeEnum = pgEnum("theme", ["light", "dark", "system"]);

export const settings = pgTable("settings", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  theme: themeEnum("theme").default("system").notNull(),
  notifications: boolean("notifications").default(true).notNull(),
});

export const usersRelations = relations(users, ({ one }) => ({
  settings: one(settings, {
    fields: [users.id],
    references: [settings.userId],
  }),
}));

export const settingsRelations = relations(settings, ({ one }) => ({
  user: one(users, {
    fields: [settings.userId],
    references: [users.id],
  }),
}));

 // ===== CORE BUSINESS TABLES =====

  // Locations table
  export const locations = pgTable("locations", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    address: text("address").notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== INVENTORY TABLES =====

  // Suppliers table
  export const suppliers = pgTable("suppliers", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    contact_info: text("contact_info"),
    bank_details: text("bank_details"), // Encrypted in application layer
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Ingredients table
  export const ingredients = pgTable("ingredients", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    unit_of_measure: unitOfMeasureEnum("unit_of_measure").notNull(),
    low_stock_threshold: decimal("low_stock_threshold", { precision: 10, scale: 2 }).notNull(),
    current_stock: decimal("current_stock", { precision: 10, scale: 2 }).default('0').notNull(),
    cost_per_unit: decimal("cost_per_unit", { precision: 10, scale: 2 }).default('0'),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Product categories table
  export const productCategories = pgTable("product_categories", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    display_order: integer("display_order").default(0).notNull(),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Products table
  export const products = pgTable("products", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    sale_price: decimal("sale_price", { precision: 10, scale: 2 }).notNull(),
    image_url: text("image_url"),
    category_id: integer("category_id")
      .references(() => productCategories.id, { onDelete: "set null" }),
    is_available_for_sale: boolean("is_available_for_sale").default(true).notNull(),
    is_recipe: boolean("is_recipe").default(false).notNull(),
    display_order: integer("display_order").default(0).notNull(),
    location_id: integer("location_id")
 .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    barcode: varchar('barcode', { length: 255 }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Recipe items table (links products to ingredients)
  export const recipeItems = pgTable("recipe_items", {
    id: serial("id").primaryKey(),
    product_id: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    ingredient_id: integer("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    quantity: decimal("quantity", { precision: 10, scale: 4 }).notNull(),
    unit_of_measure: unitOfMeasureEnum("unit_of_measure"),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== SALES TABLES =====

  // Sales transactions table
  export const salesTransactions = pgTable("sales_transactions", {
    id: serial("id").primaryKey(),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    total_amount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
    payment_method: paymentMethodEnum("payment_method").notNull(),
    transaction_time: timestamp("transaction_time", { mode: "date" }).defaultNow().notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Sales transaction items table
  export const salesTransactionItems = pgTable("sales_transaction_items", {
    id: serial("id").primaryKey(),
    transaction_id: integer("transaction_id")
      .notNull()
      .references(() => salesTransactions.id, { onDelete: "cascade" }),
    product_id: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull(),
    price_per_unit: decimal("price_per_unit", { precision: 10, scale: 2 }).notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== KITCHEN DISPLAY SYSTEM (KDS) TABLES =====

  // Kitchen orders table
  export const kitchenOrders = pgTable("kitchen_orders", {
    id: serial("id").primaryKey(),
    transaction_id: integer("transaction_id")
      .notNull()
      .references(() => salesTransactions.id, { onDelete: "cascade" }),
    status: kitchenOrderStatusEnum("status").default('pending').notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Kitchen order items table
  export const kitchenOrderItems = pgTable("kitchen_order_items", {
    id: serial("id").primaryKey(),
    kitchen_order_id: integer("kitchen_order_id")
      .notNull()
      .references(() => kitchenOrders.id, { onDelete: "cascade" }),
    product_name: varchar("product_name", { length: 255 }).notNull(),
    quantity: integer("quantity").notNull(),
    notes: text("notes"),
    is_ready: boolean("is_ready").default(false).notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== STOCK MANAGEMENT TABLES =====

  // Stock entries table (for tracking stock additions)
  export const stockEntries = pgTable("stock_entries", {
    id: serial("id").primaryKey(),
    ingredient_id: integer("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    quantity_added: decimal("quantity_added", { precision: 10, scale: 2 }).notNull(),
    entry_date: timestamp("entry_date", { mode: "date" }).defaultNow().notNull(),
    supplier_id: integer("supplier_id")
      .references(() => suppliers.id, { onDelete: "set null" }),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    notes: text("notes"),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Stock counts table (for inventory counting)
  export const stockCounts = pgTable("stock_counts", {
    id: serial("id").primaryKey(),
    count_date: date("count_date").notNull(),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    notes: text("notes"),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Stock count items table
  export const stockCountItems = pgTable("stock_count_items", {
    id: serial("id").primaryKey(),
    stock_count_id: integer("stock_count_id")
      .notNull()
      .references(() => stockCounts.id, { onDelete: "cascade" }),
    ingredient_id: integer("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    counted_quantity: decimal("counted_quantity", { precision: 10, scale: 2 }).notNull(),
    system_quantity: decimal("system_quantity", { precision: 10, scale: 2 }),
    difference: decimal("difference", { precision: 10, scale: 2 }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== PURCHASING TABLES =====

  // Purchase orders table
  export const purchaseOrders = pgTable("purchase_orders", {
    id: serial("id").primaryKey(),
    supplier_id: integer("supplier_id")
      .notNull()
      .references(() => suppliers.id, { onDelete: "cascade" }),
    order_date: date("order_date").notNull(),
    expected_delivery_date: date("expected_delivery_date"),
    status: purchaseOrderStatusEnum("status").default('draft').notNull(),
    total_cost: decimal("total_cost", { precision: 10, scale: 2 }).default('0').notNull(),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    notes: text("notes"),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Purchase order items table
  export const purchaseOrderItems = pgTable("purchase_order_items", {
    id: serial("id").primaryKey(),
    purchase_order_id: integer("purchase_order_id")
      .notNull()
      .references(() => purchaseOrders.id, { onDelete: "cascade" }),
    ingredient_id: integer("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    quantity: decimal("quantity", { precision: 10, scale: 2 }).notNull(),
    unit_price: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
    total_price: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== PERSONNEL TABLES =====

  // Employees table (extends user information)
  export const employees = pgTable("employees", {
    id: serial("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .unique()
      .references(() => users.id, { onDelete: "cascade" }),
    full_name: varchar("full_name", { length: 255 }).notNull(),
    username: varchar("username", { length: 255 }).notNull(),
    contract_type: contractTypeEnum("contract_type").notNull(),
    hire_date: date("hire_date").notNull(),
    hourly_rate: decimal("hourly_rate", { precision: 10, scale: 2 }),
    bank_details: text("bank_details"), // Encrypted in application layer
    location_id: integer("location_id")
      .references(() => locations.id, { onDelete: "set null" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Time entries table (clock in/out)
  export const timeEntries = pgTable("time_entries", {
    id: serial("id").primaryKey(),
    employee_id: integer("employee_id")
      .notNull()
      .references(() => employees.id, { onDelete: "cascade" }),
    clock_in_time: timestamp("clock_in_time", { mode: "date" }).notNull(),
    clock_out_time: timestamp("clock_out_time", { mode: "date" }),
    signature_data: text("signature_data"), // For digital signatures
    break_duration: integer("break_duration").default(0), // in minutes
    location_id: integer("location_id")
      .references(() => locations.id, { onDelete: "set null" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Shifts table (scheduled work)
  export const shifts = pgTable("shifts", {
    id: serial("id").primaryKey(),
    employee_id: integer("employee_id")
      .notNull()
      .references(() => employees.id, { onDelete: "cascade" }),
    start_time: timestamp("start_time", { mode: "date" }).notNull(),
    end_time: timestamp("end_time", { mode: "date" }).notNull(),
    date: date("date").notNull(),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    notes: text("notes"),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Leave requests table
  export const leaveRequests = pgTable("leave_requests", {
    id: serial("id").primaryKey(),
    employee_id: integer("employee_id")
      .notNull()
      .references(() => employees.id, { onDelete: "cascade" }),
    start_date: date("start_date").notNull(),
    end_date: date("end_date").notNull(),
    reason: text("reason"),
    status: leaveRequestStatusEnum("status").default('pending').notNull(),
    approved_by: integer("approved_by")
      .references(() => employees.id, { onDelete: "set null" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Payroll batches table
  export const payrollBatches = pgTable("payroll_batches", {
    id: serial("id").primaryKey(),
    period_start_date: date("period_start_date").notNull(),
    period_end_date: date("period_end_date").notNull(),
    status: payrollBatchStatusEnum("status").default('pending').notNull(),
    payment_file_url: text("payment_file_url"),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    created_by: text("created_by")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== OPERATIONS TABLES =====

  // Tasks table
  export const tasks = pgTable("tasks", {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    due_date: timestamp("due_date", { mode: "date" }),
    is_recurring: boolean("is_recurring").default(false).notNull(),
    recurrence_pattern: text("recurrence_pattern"), // JSON or cron-like pattern
    assigned_to_id: integer("assigned_to_id")
      .references(() => employees.id, { onDelete: "set null" }),
    status: taskStatusEnum("status").default('pending').notNull(),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    created_by: text("created_by")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  })

  // ===== HYGIENE & HACCP TABLES =====

  // Temperature logs table
  export const temperatureLogs = pgTable("temperature_logs", {
    id: serial("id").primaryKey(),
    equipment_name: varchar("equipment_name", { length: 255 }).notNull(),
    temperature: decimal("temperature", { precision: 5, scale: 2 }).notNull(),
    unit: varchar("unit", { length: 10 }).default('°C').notNull(),
    log_time: timestamp("log_time", { mode: "date" }).defaultNow().notNull(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    notes: text("notes"),
    is_within_range: boolean("is_within_range").notNull(),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })

  // Cleaning logs table
  export const cleaningLogs = pgTable("cleaning_logs", {
    id: serial("id").primaryKey(),
    area_or_item: varchar("area_or_item", { length: 255 }).notNull(),
    completion_time: timestamp("completion_time", { mode: "date" }).defaultNow().notNull(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    location_id: integer("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    task_id: integer("task_id")
      .references(() => tasks.id, { onDelete: "set null" }),
    notes: text("notes"),
    verified_by: text("verified_by")
      .references(() => users.id, { onDelete: "set null" }),
    created_at: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  })