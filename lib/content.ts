export type ServiceIcon =
  | 'fingerprint'
  | 'package'
  | 'monitor'
  | 'printer'
  | 'shirt'
  | 'boxes'
  | 'signpost'
  | 'file-text'
  | 'megaphone'
  | 'share'
  | 'ticket'
  | 'panel-top'

export type Service = {
  slug: string
  index: string
  title: string
  copy: string
  includes: string[]
  linkLabel: string
  icon: ServiceIcon
}

export const SERVICES: Service[] = [
  {
    slug: 'branding-graphic-design',
    index: '01',
    title: 'Branding & graphic design',
    copy: 'Logo systems, brand identity, brochures, catalogues, stationery and campaign artwork.',
    includes: ['Logo systems & lockups', 'Brand guidelines & colour systems', 'Brochures, catalogues & profiles', 'Stationery & templates'],
    linkLabel: 'Build your identity',
    icon: 'fingerprint',
  },
  {
    slug: 'print-merchandise',
    index: '02',
    title: 'Print & merchandise',
    copy: 'Commercial printing, custom apparel, corporate kits, packaging and promotional products.',
    includes: ['Offset & digital printing', 'Custom apparel & uniforms', 'Corporate gift kits', 'Packaging & labels'],
    linkLabel: 'Put your brand in hand',
    icon: 'package',
  },
  {
    slug: 'digital-ui-ux',
    index: '03',
    title: 'Digital & UI/UX',
    copy: 'Websites, landing pages and intuitive digital experiences that align with your brand.',
    includes: ['Business websites & landing pages', 'UI/UX design & wireframes', 'Design systems & components', 'Social media templates'],
    linkLabel: 'Connect on every screen',
    icon: 'monitor',
  },
  {
    slug: 'commercial-printing',
    index: '04',
    title: 'Commercial printing',
    copy: 'Brochures, catalogues, flyers, posters and stationery — designed for the press, proofed and delivered on time.',
    includes: ['Brochures & catalogues', 'Flyers, posters & calendars', 'Business cards & letterheads', 'Vendor quotes & proof checks'],
    linkLabel: 'Plan your print run',
    icon: 'printer',
  },
  {
    slug: 'custom-apparel-merchandise',
    index: '05',
    title: 'Custom apparel & merchandise',
    copy: 'T-shirts, hoodies, uniforms and event merchandise — graphics designed for the garment and produced end to end.',
    includes: ['T-shirts, hoodies & polos', 'Uniforms & workwear', 'Tote bags, caps & lanyards', 'Sample approval before bulk'],
    linkLabel: 'Dress your team',
    icon: 'shirt',
  },
  {
    slug: 'packaging-labels',
    index: '06',
    title: 'Packaging & labels',
    copy: 'Boxes, sleeves, pouches, stickers and dielines that make a product shelf-ready and unboxing worth sharing.',
    includes: ['Packaging concepts & dielines', 'Product labels & stickers', 'Unboxing inserts & cards', 'Retail shelf displays'],
    linkLabel: 'Package your product',
    icon: 'boxes',
  },
  {
    slug: 'signage-wayfinding',
    index: '07',
    title: 'Signage & wayfinding',
    copy: 'Shopfront fascia, office graphics, room plates and standees — measured, produced and installed.',
    includes: ['Fascia & window graphics', 'Office & wall graphics', 'Wayfinding & room plates', 'Standees & backdrops'],
    linkLabel: 'Claim your space',
    icon: 'signpost',
  },
  {
    slug: 'stationery-corporate-gifts',
    index: '08',
    title: 'Stationery & corporate gifts',
    copy: 'Letterheads, cards, folders, diaries and curated gift kits that keep the brand consistent in every hand.',
    includes: ['Letterheads, cards & folders', 'Onboarding kits & welcome packs', 'Diaries, calendars & planners', 'Branded corporate gifts'],
    linkLabel: 'Equip your team',
    icon: 'file-text',
  },
  {
    slug: 'advertising-campaigns',
    index: '09',
    title: 'Advertising & campaigns',
    copy: 'Key visuals, print ads, outdoor creative and sales collateral built around one strong idea.',
    includes: ['Key visuals & campaign concepts', 'Print ads & outdoor creative', 'Sales decks & one-pagers', 'Launch & offer campaigns'],
    linkLabel: 'Launch your campaign',
    icon: 'megaphone',
  },
  {
    slug: 'social-media-creatives',
    index: '10',
    title: 'Social media creatives',
    copy: 'Feed posts, stories, carousels and ad creatives in a reusable template system your team can run.',
    includes: ['Feed posts & carousels', 'Story & reel frames', 'Ad creatives in every ratio', 'Editable templates & guides'],
    linkLabel: 'Show up on the feed',
    icon: 'share',
  },
  {
    slug: 'event-wedding-stationery',
    index: '11',
    title: 'Event & wedding stationery',
    copy: 'Invitations, welcome boards, table stationery and event kits designed as one coordinated set.',
    includes: ['Invitation suites & inserts', 'Welcome boards & signage', 'Table stationery & place cards', 'Event & launch kits'],
    linkLabel: 'Set the tone',
    icon: 'ticket',
  },
  {
    slug: 'outdoor-hoardings',
    index: '12',
    title: 'Outdoor & hoardings',
    copy: 'Billboards, transit panels, metro posters and site hoardings designed for distance, motion and weather.',
    includes: ['Billboards & transit panels', 'Metro & backlit posters', 'Site hoardings & project boards', 'Production-ready artwork'],
    linkLabel: 'Go big',
    icon: 'panel-top',
  },
]

export const SERVICE_COMBOS = [
  {
    title: 'Brand + Print',
    copy: 'A new identity, applied to every printed piece from day one — cards, letterheads, brochures and signage.',
  },
  {
    title: 'Print + Merchandise',
    copy: 'One visual system across brochures, packaging, apparel and kits, so the brand feels the same in every hand.',
  },
  {
    title: 'Digital + Print',
    copy: 'A website, campaign and collateral that look like they came from the same studio — because they did.',
  },
]

export const BRIEF_CHECKLIST = [
  { title: 'The outcome', copy: 'What should this work achieve — launch, recruit, sell, inform?' },
  { title: 'The quantities', copy: 'Rough numbers for print, merchandise or pages. A range is fine.' },
  { title: 'The deadline', copy: 'When it needs to be in hand, not just approved.' },
  { title: 'The budget range', copy: 'A range is enough; we will shape the scope around it.' },
]

export const PROCESS_STEPS = [
  { range: '01', title: 'Discover', copy: 'Understand the goal, audience and constraints.' },
  { range: '02', title: 'Define', copy: 'Confirm scope, specifications and quote.' },
  { range: '03', title: 'Design', copy: 'Develop concepts and refine the direction.' },
  { range: '04', title: 'Approve', copy: 'Review proofs and confirm in writing.' },
  { range: '05', title: 'Prepare', copy: 'Finalise artwork and production files.' },
  { range: '06', title: 'Produce', copy: 'Coordinate vendors and follow milestones.' },
  { range: '07', title: 'Check', copy: 'Verify quality against agreed specifications.' },
  { range: '08', title: 'Deliver', copy: 'Coordinate handover and follow up.' },
]

export const PROCESS_GROUPS = [
  { range: '01–02', title: 'Get aligned', copy: 'Discover the goal. Confirm scope, specifications and quote.' },
  { range: '03–04', title: 'Create & approve', copy: 'Develop the design. Review proofs and confirm in writing.' },
  { range: '05–06', title: 'Coordinate & check', copy: 'Follow production milestones. Check agreed specifications.' },
  { range: '07–08', title: 'Deliver & follow up', copy: 'Coordinate the handover. Gather feedback and next requirements.' },
]

export const WHY_POINTS = [
  'Clear briefs, quotations and project scope',
  'Design and production coordination in one workflow',
  'Vendor options matched to requirements',
  'Approval checkpoints before production',
  'Quality and delivery coordination',
]

export const WORKING_PRINCIPLES = [
  {
    title: 'Clarity first',
    copy: 'Every project starts with a clear brief, a written scope and a quote you can read in one sitting.',
  },
  {
    title: 'One connected system',
    copy: 'Design, print and production are planned together, so nothing gets lost between vendors.',
  },
  {
    title: 'Approval at every step',
    copy: 'Proofs are confirmed in writing before anything goes to production. No surprises at delivery.',
  },
  {
    title: 'Finish what we start',
    copy: 'We follow the job through delivery and check the result against the brief — then plan what is next.',
  },
]

export const CREATIVE_VALUES = [
  {
    icon: 'scan' as const,
    title: 'Clarity over decoration',
    copy: 'Every element earns its place. If it does not help the message, it goes.',
  },
  {
    icon: 'pen' as const,
    title: 'Craft in the details',
    copy: 'Type, spacing, paper and finish — the small decisions are what people remember as the brand.',
  },
  {
    icon: 'combine' as const,
    title: 'One connected system',
    copy: 'From logo to hoarding, everything is designed to belong together.',
  },
]

export const BUDGETS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
  'Not sure yet',
]

export const TIMELINES = ['As soon as possible', 'In 2–4 weeks', 'In 1–2 months', 'In 3+ months', 'Just exploring']

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/#process', label: 'Our Process' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]
