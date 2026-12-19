export type EnquiryField =
  | 'name'
  | 'company'
  | 'email'
  | 'sector'
  | 'budget'
  | 'timeline'
  | 'details'
  | 'products'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<EnquiryField, string>>
  reference?: string
  email?: string
  sectorName?: string
  budget?: string
  productNames?: string[]
}

export const initialEnquiryState: EnquiryState = { status: 'idle' }
