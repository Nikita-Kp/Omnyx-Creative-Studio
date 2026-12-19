import { z } from 'zod'

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120, 'Name is too long'),
  company: z.string().trim().max(160, 'Company name is too long').optional().default(''),
  email: z
    .string()
    .trim()
    .max(200, 'Email is too long')
    .pipe(z.email('Enter a valid email address')),
  sector: z.string().trim().min(1, 'Choose a sector').max(120),
  budget: z.string().trim().min(1, 'Choose a budget range').max(80),
  timeline: z.string().trim().max(80).optional().default(''),
  details: z
    .string()
    .trim()
    .min(20, 'Tell us a little more — at least 20 characters')
    .max(4000, 'Please keep the brief under 4,000 characters'),
  products: z.array(z.string().trim().min(1).max(120)).max(20).optional().default([]),
})

export type EnquiryInput = z.infer<typeof enquirySchema>
