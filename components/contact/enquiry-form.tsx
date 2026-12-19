'use client'

import { useActionState, useState, type ReactNode } from 'react'
import { AlertCircle, Check, Loader2, X } from 'lucide-react'
import { submitEnquiry } from '@/app/actions/enquiry'
import { BUDGETS, TIMELINES } from '@/lib/content'
import { initialEnquiryState } from '@/lib/enquiry-types'

type FormIndustry = { slug: string; name: string }
type FormProduct = { slug: string; name: string }

type EnquiryFormProps = {
  industries: FormIndustry[]
  defaultSector: string
  defaultProducts: FormProduct[]
  defaultDetails: string
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function EnquiryForm({ industries, defaultSector, defaultProducts, defaultDetails }: EnquiryFormProps) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialEnquiryState)
  const [dismissed, setDismissed] = useState(false)
  const [selected, setSelected] = useState<string[]>(defaultProducts.map((product) => product.slug))
  const [formKey, setFormKey] = useState(0)

  const selectedProducts = defaultProducts.filter((product) => selected.includes(product.slug))
  const showSuccess = state.status === 'success' && !dismissed
  const errors = state.fieldErrors ?? {}

  if (showSuccess) {
    return (
      <div className="rounded-[6px] border border-line-light bg-white p-7 sm:p-10" role="status" aria-live="polite">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-cyan text-ink">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl font-semibold tracking-[-0.02em]">Brief received.</h2>
        <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-slate">
          Thank you. We&rsquo;ve saved your enquiry and will reply to{' '}
          <span className="font-semibold text-ink">{state.email}</span> within one business day.
        </p>

        <dl className="mt-7 grid gap-5 border-t border-line-light pt-6 sm:grid-cols-2">
          <div>
            <dt className="eyebrow">Reference</dt>
            <dd className="mt-1.5 text-base font-semibold">{state.reference}</dd>
          </div>
          <div>
            <dt className="eyebrow">Sector</dt>
            <dd className="mt-1.5 text-base font-semibold">{state.sectorName}</dd>
          </div>
          <div>
            <dt className="eyebrow">Budget</dt>
            <dd className="mt-1.5 text-base font-semibold">{state.budget}</dd>
          </div>
          {state.productNames && state.productNames.length > 0 && (
            <div>
              <dt className="eyebrow">Items in brief</dt>
              <dd className="mt-1.5 text-base font-semibold">{state.productNames.join(', ')}</dd>
            </div>
          )}
        </dl>

        <button
          type="button"
          onClick={() => {
            setDismissed(true)
            setSelected([])
            setFormKey((key) => key + 1)
          }}
          className="pill pill-dark mt-8"
        >
          Send another enquiry <span className="arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    )
  }

  return (
    <form
      key={formKey}
      action={(formData) => {
        setDismissed(false)
        formAction(formData)
      }}
      className="rounded-[6px] border border-line-light bg-white p-6 sm:p-8 lg:p-10"
      noValidate
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">Project brief</h2>
        <p className="text-xs text-slate">Fields marked * are required</p>
      </div>

      {state.status === 'error' && state.message && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[4px] border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name *" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            placeholder="Your full name"
            className="field-input"
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
        </Field>

        <Field id="company" label="Company / organisation" error={errors.company}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            placeholder="Optional"
            className="field-input"
            aria-invalid={errors.company ? 'true' : undefined}
            aria-describedby={errors.company ? 'company-error' : undefined}
          />
        </Field>

        <Field id="email" label="Email *" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="you@company.com"
            className="field-input"
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
        </Field>

        <Field id="sector" label="Sector *" error={errors.sector}>
          <select
            id="sector"
            name="sector"
            required
            defaultValue={defaultSector}
            className="field-input"
            aria-invalid={errors.sector ? 'true' : undefined}
            aria-describedby={errors.sector ? 'sector-error' : undefined}
          >
            <option value="" disabled>
              Select your sector
            </option>
            {industries.map((industry) => (
              <option key={industry.slug} value={industry.slug}>
                {industry.name}
              </option>
            ))}
          </select>
        </Field>

        <Field id="budget" label="Budget range *" error={errors.budget}>
          <select
            id="budget"
            name="budget"
            required
            defaultValue=""
            className="field-input"
            aria-invalid={errors.budget ? 'true' : undefined}
            aria-describedby={errors.budget ? 'budget-error' : undefined}
          >
            <option value="" disabled>
              Select a range
            </option>
            {BUDGETS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </Field>

        <Field id="timeline" label="Timeline" error={errors.timeline}>
          <select
            id="timeline"
            name="timeline"
            defaultValue=""
            className="field-input"
            aria-invalid={errors.timeline ? 'true' : undefined}
            aria-describedby={errors.timeline ? 'timeline-error' : undefined}
          >
            <option value="">Not sure yet</option>
            {TIMELINES.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </Field>

        <Field id="details" label="Project details *" error={errors.details} className="sm:col-span-2">
          <textarea
            id="details"
            name="details"
            required
            maxLength={4000}
            defaultValue={defaultDetails}
            placeholder="What are you making, who is it for, and when do you need it? Quantities and sizes help too."
            className="field-input"
            aria-invalid={errors.details ? 'true' : undefined}
            aria-describedby={errors.details ? 'details-error' : undefined}
          />
        </Field>
      </div>

      {selectedProducts.length > 0 && (
        <div className="mt-5">
          <p className="field-label">Items in your brief</p>
          <div className="flex flex-wrap gap-2">
            {selectedProducts.map((product) => (
              <span
                key={product.slug}
                className="inline-flex items-center gap-2 rounded-full border border-line-light bg-paper py-1.5 pr-1.5 pl-3.5 text-sm"
              >
                {product.name}
                <button
                  type="button"
                  onClick={() => setSelected((prev) => prev.filter((slug) => slug !== product.slug))}
                  aria-label={`Remove ${product.name} from brief`}
                  className="inline-flex size-6 items-center justify-center rounded-full text-slate transition-colors hover:bg-muted hover:text-ink"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
          {selected.map((slug) => (
            <input key={slug} type="hidden" name="products" value={slug} />
          ))}
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-line-light pt-7">
        <button type="submit" disabled={pending} className="pill">
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send project enquiry <span className="arrow" aria-hidden="true">↗</span>
            </>
          )}
        </button>
        <p className="max-w-[36ch] text-xs leading-relaxed text-slate">
          We reply within one business day. Your details are only used to respond to this enquiry.
        </p>
      </div>
    </form>
  )
}
