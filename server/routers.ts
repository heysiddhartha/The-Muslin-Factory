import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { sdk } from "./_core/sdk";
import { hashPassword, verifyPassword } from "./_core/password";
import type { User } from "../drizzle/schema";
import fs from "fs/promises";
import path from "path";
import crypto from "node:crypto";
import { getUploadDir } from "./_core/uploads";
import { PRINTED_PRODUCT_IMPORT_SEED } from "./catalogImportSeed";

const localAuthSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
});

const orderItemSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  image: z.string().min(1),
  quantity: z.number().int().min(1),
  price: z.number().int().min(0),
});

const catalogProductInputSchema = z.object({
  familySlug: z.enum(["printed", "crushed", "garments"]),
  productKind: z.enum(["design", "garment"]),
  name: z.string().trim().min(2).max(255),
  category: z.string().trim().max(120).nullable().optional(),
  code: z.string().trim().max(32).nullable().optional(),
  note: z.string().trim().max(2000).nullable().optional(),
  story: z.string().trim().max(4000).nullable().optional(),
  image: z.string().trim().min(1).max(2000),
  price: z.number().int().min(0),
  whatsappOnly: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

const imageUploadSchema = z.object({
  fileName: z.string().trim().min(1).max(255),
  dataUrl: z.string().min(20),
});

const toSafeUser = (user: User | null | undefined) =>
  user
    ? {
        id: user.id,
        openId: user.openId,
        name: user.name,
        email: user.email,
        loginMethod: user.loginMethod,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        lastSignedIn: user.lastSignedIn,
      }
    : null;

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => toSafeUser(opts.ctx.user)),
    signUp: publicProcedure.input(localAuthSchema).mutation(async ({ input, ctx }) => {
      const normalizedEmail = input.email.trim().toLowerCase();
      const existingUser = await db.getUserByEmail(normalizedEmail);

      if (existingUser) {
        throw new Error("An account with this email already exists.");
      }

      const openId = `local:${normalizedEmail}`;
      await db.createUser({
        openId,
        name: input.name?.trim() || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        passwordHash: hashPassword(input.password),
        loginMethod: "email",
        lastSignedIn: new Date(),
      });

      const sessionToken = await sdk.createSessionToken(openId, {
        name: input.name?.trim() || normalizedEmail.split("@")[0],
      });

      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: 1000 * 60 * 60 * 24 * 365 });

      return { success: true } as const;
    }),
    signIn: publicProcedure.input(localAuthSchema.pick({ email: true, password: true })).mutation(async ({ input, ctx }) => {
      const normalizedEmail = input.email.trim().toLowerCase();
      const user = await db.getUserByEmail(normalizedEmail);

      if (!user?.passwordHash || !verifyPassword(input.password, user.passwordHash)) {
        throw new Error("Invalid email or password.");
      }

      const sessionToken = await sdk.createSessionToken(user.openId, {
        name: user.name || normalizedEmail.split("@")[0],
      });

      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: 1000 * 60 * 60 * 24 * 365 });

      await db.upsertUser({
        openId: user.openId,
        lastSignedIn: new Date(),
      });

      return { success: true } as const;
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  catalog: router({
    list: publicProcedure.query(async () => {
      return db.getCatalogProducts();
    }),
  }),
  orders: router({
    mine: protectedProcedure.query(async ({ ctx }) => {
      return db.getOrdersByUserId(ctx.user.id);
    }),
    place: protectedProcedure
      .input(z.object({ items: z.array(orderItemSchema).min(1) }))
      .mutation(async ({ input, ctx }) => {
        const totalAmount = input.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        );

        const orderNumber = `TMF-${Date.now().toString().slice(-8)}`;
        const orderId = await db.createOrder(
          {
            orderNumber,
            userId: ctx.user.id,
            status: "pending",
            currency: "INR",
            totalAmount,
            customerName: ctx.user.name || "Customer",
            customerEmail: ctx.user.email || "",
            itemsSnapshot: input.items,
          },
          input.items.map((item) => ({
            orderId: 0,
            productName: item.name,
            productImage: item.image,
            unitAmount: item.price,
            quantity: item.quantity,
            lineTotal: item.price * item.quantity,
          })),
        );

        return {
          success: true,
          orderId,
          orderNumber,
        } as const;
      }),
  }),
  admin: router({
    orders: adminProcedure.query(async () => {
      return db.getAllOrders();
    }),
    catalogProducts: adminProcedure.query(async () => {
      return db.getCatalogProducts({ includeInactive: true });
    }),
    uploadImage: adminProcedure
      .input(imageUploadSchema)
      .mutation(async ({ input }) => {
        const matches = input.dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);

        if (!matches) {
          throw new Error("Please upload a valid image file.");
        }

        const mimeType = matches[1];
        const base64Data = matches[2];
        const extensionMap: Record<string, string> = {
          "image/jpeg": ".jpg",
          "image/jpg": ".jpg",
          "image/png": ".png",
          "image/webp": ".webp",
          "image/gif": ".gif",
          "image/svg+xml": ".svg",
        };
        const extension = extensionMap[mimeType];

        if (!extension) {
          throw new Error("Unsupported image format.");
        }

        const safeBaseName = path
          .basename(input.fileName, path.extname(input.fileName))
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .slice(0, 60) || "product-image";

        const finalFileName = `${safeBaseName}-${crypto.randomBytes(4).toString("hex")}${extension}`;
        const uploadPath = path.join(getUploadDir(), finalFileName);

        await fs.writeFile(uploadPath, Buffer.from(base64Data, "base64"));

        return {
          success: true,
          path: `/uploads/${finalFileName}`,
        } as const;
      }),
    importPrintedSeed: adminProcedure.mutation(async () => {
      const existingProducts = await db.getCatalogProducts({ includeInactive: true });
      let importedCount = 0;

      for (const product of PRINTED_PRODUCT_IMPORT_SEED) {
        const alreadyExists = existingProducts.some((existing) => {
          const sameCode = product.code && existing.code === product.code;
          const sameName = existing.name === product.name;
          const sameImage = existing.image === product.image;
          return Boolean(sameCode) || (sameName && sameImage);
        });

        if (alreadyExists) continue;

        await db.createCatalogProduct(product);
        importedCount += 1;
      }

      return {
        success: true,
        importedCount,
      } as const;
    }),
    createCatalogProduct: adminProcedure
      .input(catalogProductInputSchema)
      .mutation(async ({ input }) => {
        await db.createCatalogProduct({
          familySlug: input.familySlug,
          productKind: input.productKind,
          name: input.name,
          category: input.category ?? null,
          code: input.code ?? null,
          note: input.note ?? null,
          story: input.story ?? null,
          image: input.image,
          price: input.price,
          whatsappOnly: input.whatsappOnly ? 1 : 0,
          isActive: input.isActive ? 1 : 0,
          sortOrder: input.sortOrder,
        });

        return { success: true } as const;
      }),
    updateCatalogProduct: adminProcedure
      .input(catalogProductInputSchema.extend({ id: z.number().int().positive() }))
      .mutation(async ({ input }) => {
        await db.updateCatalogProduct(input.id, {
          familySlug: input.familySlug,
          productKind: input.productKind,
          name: input.name,
          category: input.category ?? null,
          code: input.code ?? null,
          note: input.note ?? null,
          story: input.story ?? null,
          image: input.image,
          price: input.price,
          whatsappOnly: input.whatsappOnly ? 1 : 0,
          isActive: input.isActive ? 1 : 0,
          sortOrder: input.sortOrder,
        });

        return { success: true } as const;
      }),
    deleteCatalogProduct: adminProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .mutation(async ({ input }) => {
        await db.deleteCatalogProduct(input.id);
        return { success: true } as const;
      }),
    updateOrderStatus: adminProcedure
      .input(
        z.object({
          orderId: z.number().int().positive(),
          status: z.enum(["pending", "paid", "cancelled"]),
        }),
      )
      .mutation(async ({ input }) => {
        const updatedOrder = await db.updateOrderStatus(input.orderId, input.status);

        return {
          success: true,
          order: updatedOrder,
        } as const;
      }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
