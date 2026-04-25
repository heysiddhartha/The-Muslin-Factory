import { asc, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  catalogProducts,
  InsertCatalogProduct,
  InsertOrder,
  InsertOrderItem,
  InsertUser,
  orderItems,
  orders,
  users,
} from "../drizzle/schema";
import { ENV } from './_core/env';
import { DEFAULT_CATALOG_PRODUCTS } from "./catalogDefaults";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const result = await db.select().from(users).where(eq(users.email, normalizedEmail)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createUser(user: InsertUser) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.insert(users).values(user);
  return getUserByOpenId(user.openId!);
}

export async function createOrder(
  order: InsertOrder,
  items: InsertOrderItem[],
) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.insert(orders).values(order);
  const createdOrder = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, order.orderNumber))
    .limit(1);

  const orderId = createdOrder[0]?.id;

  if (!orderId) {
    throw new Error("Failed to create order");
  }

  if (items.length > 0) {
    await db.insert(orderItems).values(
      items.map((item) => ({
        ...item,
        orderId,
      })),
    );
  }

  return orderId;
}

export async function getOrdersByUserId(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get orders: database not available");
    return [];
  }

  const userOrders = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt));

  if (userOrders.length === 0) return [];

  const items = await db
    .select()
    .from(orderItems);

  return userOrders.map((order) => ({
    ...order,
    items: items.filter((item) => item.orderId === order.id),
  }));
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get all orders: database not available");
    return [];
  }

  const allOrders = await db
    .select()
    .from(orders)
    .orderBy(desc(orders.createdAt));

  if (allOrders.length === 0) return [];

  const items = await db.select().from(orderItems);

  return allOrders.map((order) => ({
    ...order,
    items: items.filter((item) => item.orderId === order.id),
  }));
}

export async function updateOrderStatus(
  orderId: number,
  status: "pending" | "paid" | "cancelled",
) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .update(orders)
    .set({ status })
    .where(eq(orders.id, orderId));

  const updatedOrder = await db
    .select()
    .from(orders)
    .where(eq(orders.id, orderId))
    .limit(1);

  return updatedOrder[0] ?? null;
}

async function ensureCatalogSeeded(db: NonNullable<Awaited<ReturnType<typeof getDb>>>) {
  const existing = await db.select().from(catalogProducts).limit(1);

  if (existing.length > 0) return;

  await db.insert(catalogProducts).values(DEFAULT_CATALOG_PRODUCTS);
}

export async function getCatalogProducts(options?: { includeInactive?: boolean }) {
  const db = await getDb();
  if (!db) {
    return DEFAULT_CATALOG_PRODUCTS.map((product, index) => ({
      id: index + 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...product,
    }));
  }

  await ensureCatalogSeeded(db);

  const products = await db
    .select()
    .from(catalogProducts)
    .orderBy(asc(catalogProducts.sortOrder), asc(catalogProducts.id));

  if (options?.includeInactive) return products;

  return products.filter((product) => product.isActive === 1);
}

export async function createCatalogProduct(product: InsertCatalogProduct) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.insert(catalogProducts).values(product);
}

export async function updateCatalogProduct(id: number, product: Partial<InsertCatalogProduct>) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .update(catalogProducts)
    .set(product)
    .where(eq(catalogProducts.id, id));
}

export async function deleteCatalogProduct(id: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.delete(catalogProducts).where(eq(catalogProducts.id, id));
}

// TODO: add feature queries here as your schema grows.
