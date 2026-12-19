import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const industries = pgTable('industries', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  group: text('group').notNull(),
  tagline: text('tagline').notNull(),
  summary: text('summary').notNull(),
  description: text('description').notNull(),
  deliverables: jsonb('deliverables').$type<string[]>().notNull().default([]),
  image: text('image').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  featured: boolean('featured').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  industryId: integer('industry_id').notNull(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  summary: text('summary').notNull(),
  description: text('description').notNull(),
  specs: jsonb('specs').$type<{ label: string; value: string }[]>().notNull().default([]),
  materials: text('materials'),
  leadTime: text('lead_time'),
  moq: text('moq'),
  image: text('image').notNull(),
  featured: boolean('featured').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  reference: text('reference').notNull().unique(),
  name: text('name').notNull(),
  company: text('company'),
  email: text('email').notNull(),
  sector: text('sector').notNull(),
  budget: text('budget').notNull(),
  timeline: text('timeline'),
  details: text('details').notNull(),
  products: jsonb('products').$type<string[]>().notNull().default([]),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Industry = typeof industries.$inferSelect
export type Product = typeof products.$inferSelect
export type Enquiry = typeof enquiries.$inferSelect
