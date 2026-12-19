import { and, asc, count, eq, inArray, ne } from 'drizzle-orm'
import { db } from './db'
import { industries, products } from './db/schema'
import type { Industry, Product } from './db/schema'

export type IndustryWithCount = Industry & { productCount: number }

export async function getIndustries(): Promise<Industry[]> {
  return db.select().from(industries).orderBy(asc(industries.sortOrder))
}

export async function getIndustriesWithCounts(): Promise<IndustryWithCount[]> {
  const rows = await db
    .select({ industry: industries, productCount: count(products.id) })
    .from(industries)
    .leftJoin(products, eq(products.industryId, industries.id))
    .groupBy(industries.id)
    .orderBy(asc(industries.sortOrder))

  return rows.map((row) => ({ ...row.industry, productCount: Number(row.productCount) }))
}

export async function getFeaturedIndustries(): Promise<Industry[]> {
  return db
    .select()
    .from(industries)
    .where(eq(industries.featured, true))
    .orderBy(asc(industries.sortOrder))
}

export async function getIndustryBySlug(slug: string): Promise<Industry | null> {
  const rows = await db.select().from(industries).where(eq(industries.slug, slug)).limit(1)
  return rows[0] ?? null
}

export async function getIndustryById(id: number): Promise<Industry | null> {
  const rows = await db.select().from(industries).where(eq(industries.id, id)).limit(1)
  return rows[0] ?? null
}

export async function getProductsByIndustry(industryId: number): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(eq(products.industryId, industryId))
    .orderBy(asc(products.sortOrder))
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1)
  return rows[0] ?? null
}

export async function getRelatedProducts(industryId: number, excludeId: number): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(and(eq(products.industryId, industryId), ne(products.id, excludeId)))
    .orderBy(asc(products.sortOrder))
    .limit(3)
}

export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  if (slugs.length === 0) return []
  return db.select().from(products).where(inArray(products.slug, slugs))
}

export async function getOtherIndustries(excludeId: number, limit = 3): Promise<Industry[]> {
  return db
    .select()
    .from(industries)
    .where(ne(industries.id, excludeId))
    .orderBy(asc(industries.sortOrder))
    .limit(limit)
}
