'use server'

import { randomUUID } from 'node:crypto'
import { eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import { enquiries, industries, products } from '@/lib/db/schema'
import { BUDGETS, TIMELINES } from '@/lib/content'
import { enquirySchema } from '@/lib/validation'
import type { EnquiryField, EnquiryState } from '@/lib/enquiry-types'

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const trap = formData.get('website')
  if (typeof trap === 'string' && trap.trim() !== '') {
    return { status: 'error', message: 'Something went wrong. Please try again.' }
  }

  const rawProducts = formData
    .getAll('products')
    .filter((value): value is string => typeof value === 'string')

  const parsed = enquirySchema.safeParse({
    name: formData.get('name') ?? '',
    company: formData.get('company') ?? '',
    email: formData.get('email') ?? '',
    sector: formData.get('sector') ?? '',
    budget: formData.get('budget') ?? '',
    timeline: formData.get('timeline') ?? '',
    details: formData.get('details') ?? '',
    products: rawProducts,
  })

  if (!parsed.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string' && !fieldErrors[key as EnquiryField]) {
        fieldErrors[key as EnquiryField] = issue.message
      }
    }
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors }
  }

  const data = parsed.data

  const [sectorRow] = await db.select().from(industries).where(eq(industries.slug, data.sector)).limit(1)
  if (!sectorRow) {
    return {
      status: 'error',
      message: 'Please check the highlighted fields.',
      fieldErrors: { sector: 'Choose a sector from the list' },
    }
  }

  if (!BUDGETS.includes(data.budget)) {
    return {
      status: 'error',
      message: 'Please check the highlighted fields.',
      fieldErrors: { budget: 'Choose a budget range from the list' },
    }
  }

  if (data.timeline && !TIMELINES.includes(data.timeline)) {
    return {
      status: 'error',
      message: 'Please check the highlighted fields.',
      fieldErrors: { timeline: 'Choose a timeline from the list' },
    }
  }

  let productRows: { slug: string; name: string }[] = []
  if (data.products.length > 0) {
    const uniqueSlugs = [...new Set(data.products)]
    productRows = await db
      .select({ slug: products.slug, name: products.name })
      .from(products)
      .where(inArray(products.slug, uniqueSlugs))
  }

  const year = new Date().getFullYear()

  try {
    const reference = await db.transaction(async (tx) => {
      const [inserted] = await tx
        .insert(enquiries)
        .values({
          reference: `pending-${randomUUID()}`,
          name: data.name,
          company: data.company || null,
          email: data.email,
          sector: sectorRow.slug,
          budget: data.budget,
          timeline: data.timeline || null,
          details: data.details,
          products: productRows.map((product) => product.slug),
        })
        .returning({ id: enquiries.id })

      const ref = `OMX-${year}-${String(inserted.id).padStart(4, '0')}`
      await tx.update(enquiries).set({ reference: ref }).where(eq(enquiries.id, inserted.id))
      return ref
    })

    return {
      status: 'success',
      reference,
      email: data.email,
      sectorName: sectorRow.name,
      budget: data.budget,
      productNames: productRows.map((product) => product.name),
    }
  } catch (error) {
    console.error('[v0] Failed to save enquiry:', error)
    return {
      status: 'error',
      message: 'We could not save your brief just now. Please try again in a moment.',
    }
  }
}
