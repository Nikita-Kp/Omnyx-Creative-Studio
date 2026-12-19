export type Spec = { label: string; value: string }

export type Product = {
  slug: string
  name: string
  category: string
  summary: string
  description: string
  specs: Spec[]
  materials: string
  leadTime: string
  moq: string
  image: string
}

export type Industry = {
  slug: string
  name: string
  group: string
  preview: string
  tagline: string
  summary: string
  description: string
  deliverables: string[]
  image: string
  featured?: boolean
  serviceSlugs: string[]
  products: Product[]
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'hospitals-clinics',
    name: 'Hospitals & Clinics',
    group: 'Health & Education',
    preview: 'Patient forms, signage & awareness material',
    tagline: 'Clear communication, from reception to recovery.',
    summary:
      'Patient forms, wayfinding, awareness posters and staff identity that make a clinical environment feel calm and legible.',
    description:
      'Hospitals and clinics run on trust. Every form, sign and poster is a chance to reduce anxiety and explain the next step clearly. We design patient-facing print and signage systems that stay consistent across departments, branches and languages.',
    deliverables: ['Patient forms & records', 'Wayfinding & signage', 'Awareness posters', 'Staff ID & lanyards', 'Department stationery'],
    image: '/images/industries/healthcare.webp',
    featured: true,
    serviceSlugs: ['branding-graphic-design', 'commercial-printing', 'signage-wayfinding'],
    products: [
      {
        slug: 'hospital-patient-forms',
        name: 'Patient Forms & Records',
        category: 'Patient communication',
        summary: 'Admission forms, consent sheets and prescription pads designed for clarity at the counter.',
        description:
          'A coordinated set of patient-facing forms with clear hierarchy, generous writing space and consistent headers. Print-ready files are prepared for digital or offset runs, with carbonless duplicate options for reception desks.',
        specs: [
          { label: 'Format', value: 'A4 / A5 pads' },
          { label: 'Sizes', value: 'Single & duplicate sets' },
          { label: 'Finish', value: 'Carbonless or offset' },
          { label: 'Delivery', value: 'Print-ready PDF + proofs' },
        ],
        materials: '70–100 gsm bond paper, carbonless duplicate sets',
        leadTime: '5–8 working days',
        moq: '500 forms per type',
        image: '/images/products/forms.png',
      },
      {
        slug: 'hospital-wayfinding-signage',
        name: 'Clinic Signage & Wayfinding',
        category: 'Wayfinding',
        summary: 'Department boards, directional signs and room plates that guide patients at a glance.',
        description:
          'A modular signage family covering reception, corridors, lifts and consultation rooms. Colour-coded departments and clear typographic hierarchy help patients find their way without asking twice.',
        specs: [
          { label: 'Format', value: 'Rigid boards & vinyl' },
          { label: 'Sizes', value: 'A4 to 1200 mm panels' },
          { label: 'Finish', value: 'Matte laminate, acrylic' },
          { label: 'Delivery', value: 'Installation-ready artwork' },
        ],
        materials: 'Aluminium composite, acrylic, matte vinyl',
        leadTime: '7–12 working days',
        moq: '10 signs per batch',
        image: '/images/products/signage.png',
      },
      {
        slug: 'hospital-awareness-posters',
        name: 'Health Awareness Posters',
        category: 'Awareness',
        summary: 'Campaign posters for waiting areas, wards and community outreach.',
        description:
          'Poster series that turn health guidance into something people actually read. Each layout is built around one clear message, with space for local details and a consistent footer for your trust or clinic.',
        specs: [
          { label: 'Format', value: 'A2 / A1 posters' },
          { label: 'Sizes', value: 'A3 to A0' },
          { label: 'Finish', value: 'Matte or satin' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '170–250 gsm art paper, matte lamination',
        leadTime: '3–5 working days',
        moq: '50 posters per design',
        image: '/images/products/poster.png',
      },
      {
        slug: 'hospital-staff-id-cards',
        name: 'Staff ID Cards & Lanyards',
        category: 'Staff identity',
        summary: 'Durable ID cards, holders and branded lanyards for every department.',
        description:
          'Staff identity that is easy to read and comfortable to wear all shift. Cards are designed for variable data printing, with colour-coded roles and matching lanyards and holders.',
        specs: [
          { label: 'Format', value: 'CR80 cards' },
          { label: 'Sizes', value: '85.6 × 54 mm' },
          { label: 'Finish', value: 'Matte laminate, variable data' },
          { label: 'Delivery', value: 'Print-ready + data template' },
        ],
        materials: 'PVC card stock, polyester lanyard',
        leadTime: '5–7 working days',
        moq: '100 cards',
        image: '/images/products/id-cards.png',
      },
    ],
  },
  {
    slug: 'schools',
    name: 'Schools',
    group: 'Health & Education',
    preview: 'Prospectuses, stationery & campus collateral',
    tagline: 'A school brand that parents trust at first glance.',
    summary: 'Prospectuses, stationery, notebooks and campus signage that make every school day feel considered.',
    description:
      'Parents judge a school long before they visit. A consistent prospectus, stationery kit and campus signage tell them the school is organised, warm and serious about detail. We design for admissions season and for everyday classroom use.',
    deliverables: ['Prospectus & admissions', 'School stationery', 'Student notebooks', 'Campus signage', 'Event & notice boards'],
    image: '/images/industries/education.webp',
    featured: true,
    serviceSlugs: ['branding-graphic-design', 'commercial-printing', 'stationery-corporate-gifts'],
    products: [
      {
        slug: 'school-prospectus',
        name: 'School Prospectus',
        category: 'Admissions',
        summary: 'A printed prospectus that tells your school story in a way parents remember.',
        description:
          'A multi-page prospectus with a clear narrative: values, curriculum, campus life and admissions. Designed for both the admissions office and the school fair, with matching application inserts.',
        specs: [
          { label: 'Format', value: 'A4 portrait booklet' },
          { label: 'Sizes', value: '8–24 pages' },
          { label: 'Finish', value: 'Saddle-stitched, matte' },
          { label: 'Delivery', value: 'Print-ready PDF + proof' },
        ],
        materials: '170 gsm cover, 130 gsm inner pages',
        leadTime: '7–10 working days',
        moq: '250 copies',
        image: '/images/products/brochure.png',
      },
      {
        slug: 'school-stationery-kit',
        name: 'School Stationery Kit',
        category: 'Stationery',
        summary: 'Letterheads, envelopes, folders and visitor cards in one consistent system.',
        description:
          'Everyday stationery for the front office, accounts and admissions. One grid, one type scale and one colour system across letterheads, envelopes, folders and visitor badges.',
        specs: [
          { label: 'Format', value: 'A4 / DL / A5' },
          { label: 'Sizes', value: 'Letterhead, envelope, folder' },
          { label: 'Finish', value: 'Offset or digital' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '100 gsm bond, 300 gsm card folders',
        leadTime: '5–8 working days',
        moq: '500 pieces per item',
        image: '/images/products/stationery.png',
      },
      {
        slug: 'school-notebooks-diaries',
        name: 'Student Notebooks & Diaries',
        category: 'Classroom',
        summary: 'Branded notebooks and academic diaries for students and staff.',
        description:
          'Notebooks that survive a school year: sturdy covers, clean page layouts and a cover system that can change by year group or house. Diaries include term dates and a weekly planner.',
        specs: [
          { label: 'Format', value: 'A5 / B5 notebooks' },
          { label: 'Sizes', value: '80–160 pages' },
          { label: 'Finish', value: 'Soft-touch laminate' },
          { label: 'Delivery', value: 'Print-ready + cover template' },
        ],
        materials: '300 gsm cover, 80 gsm cream paper',
        leadTime: '10–14 working days',
        moq: '200 notebooks',
        image: '/images/products/notebook.png',
      },
      {
        slug: 'school-campus-signage',
        name: 'Campus Signage & Boards',
        category: 'Campus',
        summary: 'Classroom plates, direction boards and notice boards for a calmer campus.',
        description:
          'A wayfinding and notice system that works for new parents, visitors and students. Modular plates let you add rooms and departments without redesigning the set.',
        specs: [
          { label: 'Format', value: 'Rigid boards & plates' },
          { label: 'Sizes', value: 'A4 to 900 mm panels' },
          { label: 'Finish', value: 'Matte laminate' },
          { label: 'Delivery', value: 'Installation-ready artwork' },
        ],
        materials: 'Aluminium composite, acrylic, vinyl',
        leadTime: '7–12 working days',
        moq: '10 signs per batch',
        image: '/images/products/signage.png',
      },
    ],
  },
  {
    slug: 'colleges-universities',
    name: 'Colleges & Universities',
    group: 'Health & Education',
    preview: 'Admission brochures, student IDs & fest collateral',
    tagline: 'A campus identity that works across every department.',
    summary: 'Admission brochures, student IDs, fest posters and department merchandise for higher education.',
    description:
      'A university is many brands under one name. We build a flexible identity system that holds together across admissions, student life, events and merchandise — so every department looks like the same institution.',
    deliverables: ['Admission brochures', 'Student ID cards', 'Fest & event posters', 'Department merchandise', 'Campus wayfinding'],
    image: '/images/industries/colleges.png',
    serviceSlugs: ['branding-graphic-design', 'custom-apparel-merchandise', 'advertising-campaigns'],
    products: [
      {
        slug: 'college-admission-brochure',
        name: 'Admission Brochure & Prospectus',
        category: 'Admissions',
        summary: 'Course guides and prospectuses that make complex programmes easy to compare.',
        description:
          'Structured course listings, campus photography and clear fee and eligibility tables. Designed to be read quickly at a counselling desk and in depth at home.',
        specs: [
          { label: 'Format', value: 'A4 booklet' },
          { label: 'Sizes', value: '16–48 pages' },
          { label: 'Finish', value: 'Saddle-stitched or perfect bound' },
          { label: 'Delivery', value: 'Print-ready PDF + proof' },
        ],
        materials: '200 gsm cover, 130 gsm inner pages',
        leadTime: '8–12 working days',
        moq: '300 copies',
        image: '/images/products/brochure.png',
      },
      {
        slug: 'college-student-id-cards',
        name: 'Student ID Cards',
        category: 'Campus identity',
        summary: 'Student and faculty ID cards with variable data, holders and lanyards.',
        description:
          'A durable card system for thousands of students, with role colour-coding, barcode areas and a data template your admin team can fill each year.',
        specs: [
          { label: 'Format', value: 'CR80 cards' },
          { label: 'Sizes', value: '85.6 × 54 mm' },
          { label: 'Finish', value: 'Matte laminate, variable data' },
          { label: 'Delivery', value: 'Print-ready + data template' },
        ],
        materials: 'PVC card stock, polyester lanyard',
        leadTime: '5–8 working days',
        moq: '250 cards',
        image: '/images/products/id-cards.png',
      },
      {
        slug: 'college-fest-posters',
        name: 'Fest & Event Posters',
        category: 'Events',
        summary: 'Poster series for fests, seminars and campus campaigns.',
        description:
          'Bold, flexible poster layouts that can be adapted for every event on the calendar. Each design keeps the institution identity while letting the event energy come through.',
        specs: [
          { label: 'Format', value: 'A2 / A1 posters' },
          { label: 'Sizes', value: 'A3 to A0' },
          { label: 'Finish', value: 'Matte or satin' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '170–250 gsm art paper',
        leadTime: '3–5 working days',
        moq: '50 posters per design',
        image: '/images/products/poster.png',
      },
      {
        slug: 'college-department-merch',
        name: 'Department Merchandise',
        category: 'Merchandise',
        summary: 'T-shirts, hoodies and department kits for students, clubs and convocations.',
        description:
          'Merch students actually wear. Screen-printed tees and hoodies with clean department marks, plus a size and quantity sheet to keep ordering simple.',
        specs: [
          { label: 'Format', value: 'Tees & hoodies' },
          { label: 'Sizes', value: 'XS–3XL' },
          { label: 'Finish', value: 'Screen print or embroidery' },
          { label: 'Delivery', value: 'Print-ready artwork + size sheet' },
        ],
        materials: '180 gsm cotton, 320 gsm fleece',
        leadTime: '10–15 working days',
        moq: '50 pieces per design',
        image: '/images/products/apparel.png',
      },
    ],
  },
  {
    slug: 'cafes-restaurants',
    name: 'Cafés & Restaurants',
    group: 'Food & Hospitality',
    preview: 'Menus, takeaway packaging & promotions',
    tagline: 'Menus, packaging and signage that make people want to stay.',
    summary: 'Menu cards, takeaway packaging, in-store posters and staff apparel for cafés and restaurants.',
    description:
      'Hospitality is detail. A well-set menu, a cup sleeve that feels good in the hand and a poster that changes with the season all shape how a place is remembered. We design the whole set so it works together.',
    deliverables: ['Menu cards & table tents', 'Takeaway packaging', 'Cup sleeves & bags', 'In-store posters', 'Staff aprons & tees'],
    image: '/images/industries/hospitality.webp',
    featured: true,
    serviceSlugs: ['branding-graphic-design', 'packaging-labels', 'signage-wayfinding'],
    products: [
      {
        slug: 'cafe-menu-cards',
        name: 'Menu Cards & Table Tents',
        category: 'Menu',
        summary: 'Menus that are easy to scan, priced clearly and built to last.',
        description:
          'A menu system covering the main card, seasonal inserts, table tents and counter boards. Laminated or hard-backed options keep menus looking fresh through daily service.',
        specs: [
          { label: 'Format', value: 'A4 / A5 / DL' },
          { label: 'Sizes', value: 'Table tent 100 × 150 mm' },
          { label: 'Finish', value: 'Matte lamination' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '350 gsm card, soft-touch laminate',
        leadTime: '4–6 working days',
        moq: '100 pieces per design',
        image: '/images/products/menu.png',
      },
      {
        slug: 'cafe-takeaway-packaging',
        name: 'Takeaway Packaging & Cup Sleeves',
        category: 'Takeaway',
        summary: 'Cup sleeves, bags, boxes and stickers with your brand on every order.',
        description:
          'A takeaway set that travels well: printed cup sleeves, kraft bags, food boxes and sealing stickers. Artwork is prepared to each supplier dieline so nothing gets lost in production.',
        specs: [
          { label: 'Format', value: 'Sleeves, bags, boxes' },
          { label: 'Sizes', value: '8 oz to 16 oz, 3 box sizes' },
          { label: 'Finish', value: 'Flexo or digital print' },
          { label: 'Delivery', value: 'Dieline-ready artwork' },
        ],
        materials: 'Kraft board, food-grade paper',
        leadTime: '10–14 working days',
        moq: '500 pieces per item',
        image: '/images/products/packaging.png',
      },
      {
        slug: 'cafe-posters-wall-menus',
        name: 'Café Posters & Wall Menus',
        category: 'In-store',
        summary: 'Seasonal posters, counter cards and wall menus that refresh the room.',
        description:
          'Change the room with the season. Poster and wall-menu templates let you swap offers and specials without losing the look of the space.',
        specs: [
          { label: 'Format', value: 'A2 / A1 / custom' },
          { label: 'Sizes', value: 'A3 to 1200 mm' },
          { label: 'Finish', value: 'Matte or satin' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '200 gsm poster paper, foam board',
        leadTime: '3–5 working days',
        moq: '25 posters per design',
        image: '/images/products/poster.png',
      },
      {
        slug: 'cafe-staff-apparel',
        name: 'Staff Aprons & Tees',
        category: 'Team',
        summary: 'Aprons, tees and caps that make the team easy to spot and proud to wear.',
        description:
          'Workwear that holds up to a full shift. Embroidered or printed aprons, tees and caps in a consistent palette, with a size sheet for easy reordering.',
        specs: [
          { label: 'Format', value: 'Aprons, tees, caps' },
          { label: 'Sizes', value: 'S–3XL' },
          { label: 'Finish', value: 'Embroidery or screen print' },
          { label: 'Delivery', value: 'Artwork + size sheet' },
        ],
        materials: 'Cotton canvas, 180 gsm cotton',
        leadTime: '10–15 working days',
        moq: '25 pieces per design',
        image: '/images/products/apparel.png',
      },
    ],
  },
  {
    slug: 'hotels-resorts',
    name: 'Hotels & Resorts',
    group: 'Food & Hospitality',
    preview: 'Guest directories, room signage & welcome kits',
    tagline: 'Every touchpoint feels like part of the stay.',
    summary: 'Guest directories, room signage, welcome kits and stationery that carry the property character.',
    description:
      'Guests notice the small things: the folder on the desk, the sign at the lift, the card in the key wallet. We design a complete guest-experience set that feels consistent from booking to checkout.',
    deliverables: ['Guest directories', 'Room & wayfinding signage', 'Welcome kits', 'Hotel stationery', 'Event & banquet collateral'],
    image: '/images/industries/hotels.png',
    serviceSlugs: ['branding-graphic-design', 'stationery-corporate-gifts', 'signage-wayfinding'],
    products: [
      {
        slug: 'hotel-guest-directory',
        name: 'Guest Directory & Welcome Book',
        category: 'Guest experience',
        summary: 'A welcome book that explains the property beautifully and answers questions before they are asked.',
        description:
          'A hard-wearing guest directory covering services, dining, spa and local recommendations. Section tabs and clear icons make it easy to use in a hurry.',
        specs: [
          { label: 'Format', value: 'A5 hardcover' },
          { label: 'Sizes', value: '24–48 pages' },
          { label: 'Finish', value: 'Hardcover, foil optional' },
          { label: 'Delivery', value: 'Print-ready PDF + proof' },
        ],
        materials: '300 gsm cover, 150 gsm inner pages',
        leadTime: '10–14 working days',
        moq: '50 copies',
        image: '/images/products/brochure.png',
      },
      {
        slug: 'hotel-wayfinding-signage',
        name: 'Room & Wayfinding Signage',
        category: 'Wayfinding',
        summary: 'Room numbers, floor directories and lift lobby signs in a quiet, premium finish.',
        description:
          'A signage family that feels part of the architecture: brushed finishes, restrained type and clear floor logic. Designed for corridors, lifts, pools and banquet halls.',
        specs: [
          { label: 'Format', value: 'Rigid plates & panels' },
          { label: 'Sizes', value: 'A5 to 1200 mm' },
          { label: 'Finish', value: 'Brushed metal, matte acrylic' },
          { label: 'Delivery', value: 'Installation-ready artwork' },
        ],
        materials: 'Stainless steel, acrylic, vinyl',
        leadTime: '10–15 working days',
        moq: '10 signs per batch',
        image: '/images/products/signage.png',
      },
      {
        slug: 'hotel-welcome-kit',
        name: 'Welcome Kit & Tote',
        category: 'Welcome',
        summary: 'A welcome tote with local guide, amenities and a handwritten card.',
        description:
          'A take-home kit that extends the stay: canvas tote, local guide card, amenity pouch and a welcome card that can be personalised at the desk.',
        specs: [
          { label: 'Format', value: 'Tote + inserts' },
          { label: 'Sizes', value: '38 × 42 cm tote' },
          { label: 'Finish', value: 'Screen print' },
          { label: 'Delivery', value: 'Artwork + assembly guide' },
        ],
        materials: '12 oz canvas, kraft card inserts',
        leadTime: '12–18 working days',
        moq: '100 kits',
        image: '/images/products/tote.png',
      },
      {
        slug: 'hotel-stationery-suite',
        name: 'Hotel Stationery Suite',
        category: 'Stationery',
        summary: 'Letterheads, key-card wallets, notepads and feedback cards.',
        description:
          'In-room stationery that feels considered: notepads, envelopes, key-card wallets and feedback cards, all built on one grid and one palette.',
        specs: [
          { label: 'Format', value: 'A5 / DL / key wallet' },
          { label: 'Sizes', value: 'Notepad, envelope, wallet' },
          { label: 'Finish', value: 'Offset or digital' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '100 gsm bond, 300 gsm card',
        leadTime: '6–9 working days',
        moq: '250 pieces per item',
        image: '/images/products/stationery.png',
      },
    ],
  },
  {
    slug: 'custom-apparel-merchandise',
    name: 'Custom Apparel & Merchandise',
    group: 'Retail & Product',
    preview: 'T-shirts, hoodies, totes & gift kits',
    tagline: 'Merch people keep, not merch that gets left behind.',
    summary: 'T-shirts, hoodies, tote bags, notebooks and gift kits designed to be worn and used.',
    description:
      'Good merchandise starts with a good design, not a logo dropped on a blank. We design apparel and merch that fits the brand, then prepare artwork and size sheets for reliable production.',
    deliverables: ['T-shirts & hoodies', 'Tote bags', 'Branded notebooks', 'Gift kits', 'Uniforms & workwear'],
    image: '/images/industries/apparel.webp',
    serviceSlugs: ['custom-apparel-merchandise', 'print-merchandise', 'stationery-corporate-gifts'],
    products: [
      {
        slug: 'merch-custom-tees-hoodies',
        name: 'Custom T-Shirts & Hoodies',
        category: 'Apparel',
        summary: 'Screen-printed and embroidered tees and hoodies for teams, launches and events.',
        description:
          'Designs built for the garment: placement, ink colours and print method chosen for each style. Includes a size and quantity sheet for easy ordering.',
        specs: [
          { label: 'Format', value: 'Tees & hoodies' },
          { label: 'Sizes', value: 'XS–3XL' },
          { label: 'Finish', value: 'Screen print or embroidery' },
          { label: 'Delivery', value: 'Print-ready artwork + size sheet' },
        ],
        materials: '180 gsm cotton, 320 gsm fleece',
        leadTime: '10–15 working days',
        moq: '25 pieces per design',
        image: '/images/products/apparel.png',
      },
      {
        slug: 'merch-canvas-tote-bags',
        name: 'Canvas Tote Bags',
        category: 'Bags',
        summary: 'Sturdy canvas totes with a single, confident print.',
        description:
          'An everyday carry bag that doubles as a walking billboard. Natural or dyed canvas, one or two spot colours, and a print area that stays legible.',
        specs: [
          { label: 'Format', value: 'Canvas tote' },
          { label: 'Sizes', value: '38 × 42 cm' },
          { label: 'Finish', value: 'Screen print' },
          { label: 'Delivery', value: 'Artwork + placement guide' },
        ],
        materials: '10–12 oz cotton canvas',
        leadTime: '10–14 working days',
        moq: '50 bags',
        image: '/images/products/tote.png',
      },
      {
        slug: 'merch-branded-notebooks',
        name: 'Branded Notebooks & Diaries',
        category: 'Gifting',
        summary: 'Hardcover notebooks and diaries for teams, clients and events.',
        description:
          'Notebooks that feel worth keeping: hard covers, elastic closure, ribbon marker and a subtle brand mark. Available in ruled, dotted or planner interiors.',
        specs: [
          { label: 'Format', value: 'A5 hardcover' },
          { label: 'Sizes', value: '80–160 pages' },
          { label: 'Finish', value: 'Soft-touch laminate, deboss' },
          { label: 'Delivery', value: 'Print-ready + cover template' },
        ],
        materials: '300 gsm cover, 80 gsm cream paper',
        leadTime: '10–14 working days',
        moq: '100 notebooks',
        image: '/images/products/notebook.png',
      },
      {
        slug: 'merch-corporate-gift-kits',
        name: 'Corporate Gift Kits',
        category: 'Kits',
        summary: 'Boxed gift sets that combine notebook, bottle, tote and card.',
        description:
          'A curated kit in a rigid or kraft box with tissue and a printed card. We coordinate the items, the packaging and the insert so the unboxing feels like one product.',
        specs: [
          { label: 'Format', value: 'Rigid or kraft box' },
          { label: 'Sizes', value: 'A5 / A4 kit boxes' },
          { label: 'Finish', value: 'Foil, emboss, tissue' },
          { label: 'Delivery', value: 'Artwork + packing guide' },
        ],
        materials: 'Rigid board, kraft, tissue paper',
        leadTime: '12–18 working days',
        moq: '50 kits',
        image: '/images/products/packaging.png',
      },
    ],
  },
  {
    slug: 'companies-corporate-teams',
    name: 'Companies & Corporate Teams',
    group: 'Business & Property',
    preview: 'Stationery, onboarding kits & branded gifts',
    tagline: 'A brand that looks as organised as your business is.',
    summary: 'Stationery, onboarding kits, ID cards and business cards for teams of every size.',
    description:
      'From the first business card to the hundredth onboarding kit, consistency is what makes a company look established. We build a stationery and identity system your team can order from without breaking the brand.',
    deliverables: ['Corporate stationery', 'Onboarding kits', 'Employee ID cards', 'Business cards', 'Presentation templates'],
    image: '/images/industries/corporate.webp',
    featured: true,
    serviceSlugs: ['stationery-corporate-gifts', 'branding-graphic-design', 'custom-apparel-merchandise'],
    products: [
      {
        slug: 'corporate-stationery-suite',
        name: 'Corporate Stationery Suite',
        category: 'Stationery',
        summary: 'Letterheads, envelopes, folders and notepads on one consistent grid.',
        description:
          'A complete stationery system for day-to-day business: letterheads, envelopes, folders, notepads and compliment slips, all prepared as print-ready files with clear usage notes.',
        specs: [
          { label: 'Format', value: 'A4 / DL / A5' },
          { label: 'Sizes', value: 'Letterhead, envelope, folder' },
          { label: 'Finish', value: 'Offset or digital' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '100 gsm bond, 300 gsm card',
        leadTime: '5–8 working days',
        moq: '500 pieces per item',
        image: '/images/products/stationery.png',
      },
      {
        slug: 'corporate-onboarding-kits',
        name: 'Onboarding & Welcome Kits',
        category: 'Onboarding',
        summary: 'A first-day kit that makes new joiners feel part of the team.',
        description:
          'Tote, notebook, bottle, ID holder and welcome card packed in a branded box. Designed so HR can reorder components as headcount grows.',
        specs: [
          { label: 'Format', value: 'Boxed kit' },
          { label: 'Sizes', value: 'A4 kit box' },
          { label: 'Finish', value: 'Screen print, foil card' },
          { label: 'Delivery', value: 'Artwork + packing guide' },
        ],
        materials: 'Kraft board, canvas, card',
        leadTime: '12–18 working days',
        moq: '25 kits',
        image: '/images/products/tote.png',
      },
      {
        slug: 'corporate-employee-id-cards',
        name: 'Employee ID Cards & Lanyards',
        category: 'Identity',
        summary: 'Access cards, holders and lanyards with role colour-coding.',
        description:
          'A secure, readable ID system for offices and sites. Cards are designed for variable data printing, with matching holders and lanyards in your brand colours.',
        specs: [
          { label: 'Format', value: 'CR80 cards' },
          { label: 'Sizes', value: '85.6 × 54 mm' },
          { label: 'Finish', value: 'Matte laminate, variable data' },
          { label: 'Delivery', value: 'Print-ready + data template' },
        ],
        materials: 'PVC card stock, polyester lanyard',
        leadTime: '5–7 working days',
        moq: '100 cards',
        image: '/images/products/id-cards.png',
      },
      {
        slug: 'corporate-business-cards',
        name: 'Business Cards & Letterheads',
        category: 'Cards',
        summary: 'Premium cards in thick stock, with matching letterheads for every team.',
        description:
          'Business cards that feel substantial in the hand: 400 gsm stock, soft-touch or textured finishes, and a matching letterhead for each department.',
        specs: [
          { label: 'Format', value: '90 × 54 mm' },
          { label: 'Sizes', value: 'Single or double sided' },
          { label: 'Finish', value: 'Soft-touch, spot UV, foil' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '400 gsm card, uncoated or soft-touch',
        leadTime: '4–7 working days',
        moq: '100 cards per person',
        image: '/images/products/business-cards.png',
      },
    ],
  },
  {
    slug: 'commercial-print-materials',
    name: 'Commercial Print Materials',
    group: 'Retail & Product',
    preview: 'Brochures, catalogues, posters & diaries',
    tagline: 'Print that is planned, proofed and delivered on time.',
    summary: 'Brochures, catalogues, posters, diaries and business cards coordinated with specialist print partners.',
    description:
      'When print is part of how you sell, consistency and deadlines matter. We design the pieces, prepare production-ready artwork and coordinate proofs, paper choices and delivery with specialist print partners.',
    deliverables: ['Brochures & catalogues', 'Posters & flyers', 'Diaries & notebooks', 'Business cards', 'Large-format print'],
    image: '/images/industries/print.webp',
    serviceSlugs: ['commercial-printing', 'branding-graphic-design', 'outdoor-hoardings'],
    products: [
      {
        slug: 'print-brochures-catalogues',
        name: 'Brochures & Catalogues',
        category: 'Brochures',
        summary: 'Product catalogues and company brochures with clean grids and clear pricing.',
        description:
          'From a 4-page leaflet to a 64-page catalogue, we set up a grid that handles product images, specs and prices without clutter. Print-ready files include bleed, marks and paper recommendations.',
        specs: [
          { label: 'Format', value: 'A4 / A5 booklet' },
          { label: 'Sizes', value: '4–64 pages' },
          { label: 'Finish', value: 'Saddle-stitched or perfect bound' },
          { label: 'Delivery', value: 'Print-ready PDF + proof' },
        ],
        materials: '170 gsm cover, 130 gsm inner pages',
        leadTime: '7–12 working days',
        moq: '250 copies',
        image: '/images/products/brochure.png',
      },
      {
        slug: 'print-posters-flyers',
        name: 'Posters & Flyers',
        category: 'Posters',
        summary: 'Campaign posters and flyers for launches, offers and events.',
        description:
          'High-impact layouts for walls, notice boards and hand-outs. We supply print-ready files for digital, offset or large-format runs.',
        specs: [
          { label: 'Format', value: 'A2 / A1 / A5 flyers' },
          { label: 'Sizes', value: 'A6 to A0' },
          { label: 'Finish', value: 'Matte or satin' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '130–250 gsm art paper',
        leadTime: '3–5 working days',
        moq: '100 flyers / 25 posters',
        image: '/images/products/poster.png',
      },
      {
        slug: 'print-diaries-notebooks',
        name: 'Diaries & Notebooks',
        category: 'Notebooks',
        summary: 'Corporate diaries, planners and notebooks for teams and clients.',
        description:
          'Year planners, weekly diaries and soft-cover notebooks with your brand on the cover and a page layout that is actually useful.',
        specs: [
          { label: 'Format', value: 'A5 / B5' },
          { label: 'Sizes', value: '80–200 pages' },
          { label: 'Finish', value: 'Soft-touch laminate, foil' },
          { label: 'Delivery', value: 'Print-ready + cover template' },
        ],
        materials: '300 gsm cover, 80 gsm cream paper',
        leadTime: '10–14 working days',
        moq: '100 pieces',
        image: '/images/products/notebook.png',
      },
      {
        slug: 'print-business-cards',
        name: 'Business Cards & Letterheads',
        category: 'Cards',
        summary: 'Everyday print essentials, produced to a consistent standard.',
        description:
          'Business cards, letterheads, envelopes and compliment slips prepared as one print-ready set, so every reorder matches the last.',
        specs: [
          { label: 'Format', value: '90 × 54 mm / A4' },
          { label: 'Sizes', value: 'Cards, letterheads, envelopes' },
          { label: 'Finish', value: 'Matte, soft-touch, spot UV' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '400 gsm card, 100 gsm bond',
        leadTime: '4–7 working days',
        moq: '100 cards / 500 sheets',
        image: '/images/products/business-cards.png',
      },
    ],
  },
  {
    slug: 'logo-brand-identity',
    name: 'Logo & Brand Identity',
    group: 'Creative & Digital',
    preview: 'Logo systems, guidelines & brand kits',
    tagline: 'One idea, carried through every touchpoint.',
    summary: 'Logo systems, stationery, packaging and digital kits that make a brand recognisable everywhere.',
    description:
      'A logo is only the start. We build the full identity system — logo, colour, type, stationery, packaging and digital — so the brand looks the same on a business card, a box and a browser tab.',
    deliverables: ['Logo & identity system', 'Brand guidelines', 'Stationery suite', 'Packaging system', 'Digital brand kit'],
    image: '/images/industries/brand.webp',
    serviceSlugs: ['branding-graphic-design', 'packaging-labels', 'digital-ui-ux'],
    products: [
      {
        slug: 'brand-logo-identity-system',
        name: 'Logo & Identity System',
        category: 'Identity',
        summary: 'A primary logo, responsive marks and a colour and type system.',
        description:
          'Logo concepts, refinement and a complete identity system: primary and secondary marks, colour palette, typography and usage rules, delivered as editable files and a guidelines PDF.',
        specs: [
          { label: 'Format', value: 'Vector + guidelines' },
          { label: 'Sizes', value: 'SVG, PDF, PNG, AI' },
          { label: 'Finish', value: 'Full colour + mono' },
          { label: 'Delivery', value: 'Editable source files' },
        ],
        materials: 'Digital deliverables',
        leadTime: '2–4 weeks',
        moq: 'Project based',
        image: '/images/products/business-cards.png',
      },
      {
        slug: 'brand-stationery-suite',
        name: 'Brand Stationery Suite',
        category: 'Stationery',
        summary: 'Letterheads, cards, envelopes and folders that apply the identity consistently.',
        description:
          'The identity applied to the things you hand over every day. One grid, one type scale, print-ready files for every item.',
        specs: [
          { label: 'Format', value: 'A4 / DL / 90 × 54 mm' },
          { label: 'Sizes', value: 'Letterhead, card, envelope, folder' },
          { label: 'Finish', value: 'Offset or digital' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '100 gsm bond, 400 gsm card',
        leadTime: '5–8 working days',
        moq: '100 pieces per item',
        image: '/images/products/stationery.png',
      },
      {
        slug: 'brand-packaging-system',
        name: 'Brand Packaging System',
        category: 'Packaging',
        summary: 'Boxes, sleeves and labels that make the product feel finished.',
        description:
          'A packaging family built from the identity: primary boxes, sleeves, labels and stickers, with dieline-ready artwork for each format.',
        specs: [
          { label: 'Format', value: 'Boxes, sleeves, labels' },
          { label: 'Sizes', value: '3–5 SKUs' },
          { label: 'Finish', value: 'Digital or flexo print' },
          { label: 'Delivery', value: 'Dieline-ready artwork' },
        ],
        materials: 'Kraft board, white card, labels',
        leadTime: '10–15 working days',
        moq: '250 pieces per SKU',
        image: '/images/products/packaging.png',
      },
      {
        slug: 'brand-digital-kit',
        name: 'Brand Guidelines & Digital Kit',
        category: 'Digital',
        summary: 'Guidelines, templates and assets for websites, decks and social.',
        description:
          'A practical brand book plus ready-to-use templates: presentation slides, social layouts and web assets, so the team can stay on-brand without asking.',
        specs: [
          { label: 'Format', value: 'PDF + templates' },
          { label: 'Sizes', value: 'Guidelines, deck, social' },
          { label: 'Finish', value: 'Editable templates' },
          { label: 'Delivery', value: 'Source files + PDF' },
        ],
        materials: 'Digital deliverables',
        leadTime: '1–2 weeks',
        moq: 'Project based',
        image: '/images/products/web.png',
      },
    ],
  },
  {
    slug: 'advertising-marketing',
    name: 'Advertising & Marketing',
    group: 'Creative & Digital',
    preview: 'Key visuals, social creative & hoardings',
    tagline: 'Campaigns that look like one idea, everywhere.',
    summary: 'Key visuals, social creative, sales collateral and outdoor hoardings for launches and campaigns.',
    description:
      'A campaign works when every piece looks like it belongs to the same idea. We design the key visual, then roll it out across print, social and outdoor with clear templates your team can reuse.',
    deliverables: ['Campaign key visuals', 'Social media creative', 'Sales decks & brochures', 'Outdoor hoardings', 'Launch kits'],
    image: '/images/industries/campaign.webp',
    serviceSlugs: ['advertising-campaigns', 'social-media-creatives', 'outdoor-hoardings'],
    products: [
      {
        slug: 'campaign-key-visuals',
        name: 'Campaign Key Visuals',
        category: 'Campaign',
        summary: 'One strong visual idea, adapted across every format.',
        description:
          'Concept, art direction and a master key visual with adaptations for print, digital and outdoor. Includes a usage sheet for your team and partners.',
        specs: [
          { label: 'Format', value: 'Master + adaptations' },
          { label: 'Sizes', value: 'Print, digital, outdoor' },
          { label: 'Finish', value: 'Full colour' },
          { label: 'Delivery', value: 'Print-ready + web files' },
        ],
        materials: 'Digital deliverables',
        leadTime: '1–2 weeks',
        moq: 'Project based',
        image: '/images/products/poster.png',
      },
      {
        slug: 'campaign-social-media-kit',
        name: 'Social Media Creative Kit',
        category: 'Social',
        summary: 'Feed posts, stories and ad creatives built from reusable templates.',
        description:
          'A template system for paid and organic channels: feed posts, stories, carousels and ad sizes, with editable text layers so the team can publish weekly.',
        specs: [
          { label: 'Format', value: 'Templates' },
          { label: 'Sizes', value: '1:1, 4:5, 9:16' },
          { label: 'Finish', value: 'Editable source' },
          { label: 'Delivery', value: 'Template files + guide' },
        ],
        materials: 'Digital deliverables',
        leadTime: '5–8 working days',
        moq: 'Project based',
        image: '/images/products/social.png',
      },
      {
        slug: 'campaign-sales-collateral',
        name: 'Sales Decks & Brochures',
        category: 'Collateral',
        summary: 'Pitch decks, sales sheets and brochures that support the campaign.',
        description:
          'Clear, persuasive collateral for the sales team: a presentation template, one-page sales sheets and a campaign brochure.',
        specs: [
          { label: 'Format', value: 'Deck + A4 sheets' },
          { label: 'Sizes', value: '16:9 / A4' },
          { label: 'Finish', value: 'Editable templates' },
          { label: 'Delivery', value: 'Source files + PDF' },
        ],
        materials: 'Digital deliverables',
        leadTime: '5–10 working days',
        moq: 'Project based',
        image: '/images/products/brochure.png',
      },
      {
        slug: 'campaign-outdoor-hoardings',
        name: 'Outdoor Hoardings & Banners',
        category: 'Outdoor',
        summary: 'Large-format hoardings, standees and banners for launches and sites.',
        description:
          'Artwork prepared for large-format printing: hoardings, standees, banners and site boards, with legibility checked at real viewing distance.',
        specs: [
          { label: 'Format', value: 'Large format' },
          { label: 'Sizes', value: 'Up to 20 ft' },
          { label: 'Finish', value: 'Flex, vinyl, fabric' },
          { label: 'Delivery', value: 'Print-ready artwork' },
        ],
        materials: 'Flex banner, vinyl, fabric',
        leadTime: '5–10 working days',
        moq: '1 piece',
        image: '/images/products/signage.png',
      },
    ],
  },
  {
    slug: 'weddings-events',
    name: 'Weddings & Events',
    group: 'Events & Lifestyle',
    preview: 'Invitations, welcome boards & event stationery',
    tagline: 'Invitations and event details people keep.',
    summary: 'Invitation suites, welcome boards, event stationery and favours for weddings and celebrations.',
    description:
      'A wedding or event has a visual rhythm: the invitation sets the tone, the signage guides the day and the stationery ties it together. We design the full suite so every piece feels part of the same story.',
    deliverables: ['Invitation suites', 'Welcome boards & signage', 'Event stationery & menus', 'Favours & gift packaging', 'Thank-you cards'],
    image: '/images/industries/events.webp',
    serviceSlugs: ['event-wedding-stationery', 'commercial-printing', 'signage-wayfinding'],
    products: [
      {
        slug: 'wedding-invitation-suite',
        name: 'Wedding Invitation Suite',
        category: 'Invitations',
        summary: 'Invitation, RSVP, envelope and insert cards in one coordinated suite.',
        description:
          'A complete invitation suite: main card, RSVP, details insert, envelope and seal. Paper, foil and letterpress options are chosen to suit the celebration.',
        specs: [
          { label: 'Format', value: 'Invitation suite' },
          { label: 'Sizes', value: '5 × 7 in main card' },
          { label: 'Finish', value: 'Foil, letterpress, wax seal' },
          { label: 'Delivery', value: 'Print-ready + proof' },
        ],
        materials: '300–600 gsm cotton card, envelopes',
        leadTime: '7–12 working days',
        moq: '50 suites',
        image: '/images/products/invitation.png',
      },
      {
        slug: 'event-welcome-signage',
        name: 'Welcome Boards & Event Signage',
        category: 'Signage',
        summary: 'Welcome boards, seating charts and directional signs for the day.',
        description:
          'Large-format boards that guide guests and look good in photographs: welcome board, seating plan, menu board and directional signs.',
        specs: [
          { label: 'Format', value: 'Foam board / acrylic' },
          { label: 'Sizes', value: 'A1 to 900 × 1800 mm' },
          { label: 'Finish', value: 'Matte print, easel stand' },
          { label: 'Delivery', value: 'Print-ready artwork' },
        ],
        materials: 'Foam board, acrylic, vinyl',
        leadTime: '5–8 working days',
        moq: '1 piece',
        image: '/images/products/signage.png',
      },
      {
        slug: 'event-stationery-menus',
        name: 'Event Stationery & Menus',
        category: 'Stationery',
        summary: 'Menus, place cards, programmes and thank-you cards.',
        description:
          'The small pieces that make a table feel finished: menus, place cards, programmes, order of service and thank-you cards, all matching the invitation suite.',
        specs: [
          { label: 'Format', value: 'Cards & menus' },
          { label: 'Sizes', value: 'A5 menu, 90 × 50 mm place card' },
          { label: 'Finish', value: 'Matte, foil optional' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '300 gsm card, cotton paper',
        leadTime: '5–8 working days',
        moq: '50 pieces per item',
        image: '/images/products/stationery.png',
      },
      {
        slug: 'event-favours-packaging',
        name: 'Favours & Gift Packaging',
        category: 'Favours',
        summary: 'Boxes, tags and labels for favours and welcome gifts.',
        description:
          'Small boxes, kraft bags, tags and stickers that turn a favour into a keepsake. Artwork is prepared to each box dieline.',
        specs: [
          { label: 'Format', value: 'Boxes, bags, tags' },
          { label: 'Sizes', value: '3–4 favour sizes' },
          { label: 'Finish', value: 'Digital print, foil' },
          { label: 'Delivery', value: 'Dieline-ready artwork' },
        ],
        materials: 'Kraft board, card, ribbon',
        leadTime: '7–12 working days',
        moq: '50 pieces per item',
        image: '/images/products/packaging.png',
      },
    ],
  },
  {
    slug: 'websites-ui-ux',
    name: 'Websites & UI/UX',
    group: 'Creative & Digital',
    preview: 'Websites, landing pages & UI kits',
    tagline: 'Websites that look like the brand and work like a tool.',
    summary: 'Business websites, landing pages, UI kits and social templates designed for clarity and conversion.',
    description:
      'A website is where the brand meets the customer. We design responsive sites and interfaces that are easy to read, quick to navigate and consistent with everything else you print.',
    deliverables: ['Business websites', 'Landing pages', 'UI/UX design', 'Design systems', 'Social templates'],
    image: '/images/industries/digital.webp',
    serviceSlugs: ['digital-ui-ux', 'social-media-creatives', 'branding-graphic-design'],
    products: [
      {
        slug: 'web-business-website',
        name: 'Business Website Design',
        category: 'Websites',
        summary: 'A responsive website with clear structure, strong typography and a simple enquiry path.',
        description:
          'Sitemap, wireframes and high-fidelity designs for a multi-page business website, delivered as a design system your developers can build from.',
        specs: [
          { label: 'Format', value: 'Responsive web design' },
          { label: 'Sizes', value: 'Desktop, tablet, mobile' },
          { label: 'Finish', value: 'Design system + specs' },
          { label: 'Delivery', value: 'Figma source + handoff' },
        ],
        materials: 'Digital deliverables',
        leadTime: '2–4 weeks',
        moq: 'Project based',
        image: '/images/products/web.png',
      },
      {
        slug: 'web-landing-pages',
        name: 'Landing Pages & UI Kits',
        category: 'UI/UX',
        summary: 'Campaign landing pages and reusable UI components.',
        description:
          'Focused landing pages for launches and ads, plus a component library — buttons, forms, cards, navigation — so new pages can be assembled quickly.',
        specs: [
          { label: 'Format', value: 'Landing page + UI kit' },
          { label: 'Sizes', value: 'Responsive' },
          { label: 'Finish', value: 'Component library' },
          { label: 'Delivery', value: 'Figma source' },
        ],
        materials: 'Digital deliverables',
        leadTime: '1–2 weeks',
        moq: 'Project based',
        image: '/images/products/ui-kit.png',
      },
      {
        slug: 'web-social-templates',
        name: 'Social Media Templates',
        category: 'Social',
        summary: 'Editable post and story templates that match the website.',
        description:
          'A set of social templates built from the same type and colour system as the site, so the brand looks consistent from feed to page.',
        specs: [
          { label: 'Format', value: 'Templates' },
          { label: 'Sizes', value: '1:1, 4:5, 9:16' },
          { label: 'Finish', value: 'Editable source' },
          { label: 'Delivery', value: 'Template files + guide' },
        ],
        materials: 'Digital deliverables',
        leadTime: '5–8 working days',
        moq: 'Project based',
        image: '/images/products/social.png',
      },
      {
        slug: 'web-digital-brand-kit',
        name: 'Digital Brand Kit',
        category: 'Brand kit',
        summary: 'Logo files, colour tokens, type styles and stationery for the digital team.',
        description:
          'Everything the digital team needs: logo files, colour and type tokens, email signatures and matching print stationery for offline touchpoints.',
        specs: [
          { label: 'Format', value: 'Assets + guidelines' },
          { label: 'Sizes', value: 'SVG, PDF, PNG' },
          { label: 'Finish', value: 'Editable source' },
          { label: 'Delivery', value: 'Asset pack + PDF' },
        ],
        materials: 'Digital deliverables',
        leadTime: '1–2 weeks',
        moq: 'Project based',
        image: '/images/products/stationery.png',
      },
    ],
  },
  {
    slug: 'salons-beauty-studios',
    name: 'Salons & Beauty Studios',
    group: 'Events & Lifestyle',
    preview: 'Service menus, labels & social templates',
    tagline: 'A look that feels as considered as the service.',
    summary: 'Service menus, product labels, social templates and wall graphics for salons and studios.',
    description:
      'Clients choose a salon on how it looks before they sit in the chair. We design the menu, labels, social feed and interior graphics as one calm, consistent look.',
    deliverables: ['Service menus & price cards', 'Product labels & stickers', 'Social media templates', 'Wall graphics & posters', 'Loyalty cards'],
    image: '/images/industries/beauty.webp',
    serviceSlugs: ['branding-graphic-design', 'social-media-creatives', 'packaging-labels'],
    products: [
      {
        slug: 'salon-service-menu',
        name: 'Service Menu & Price Cards',
        category: 'Menu',
        summary: 'Price lists and service menus that are easy to scan and elegant to hold.',
        description:
          'A menu system for the reception desk and each station: services, prices and add-ons, with laminated or card options that stay clean through daily use.',
        specs: [
          { label: 'Format', value: 'A4 / A5 / DL' },
          { label: 'Sizes', value: 'Menu card, price list' },
          { label: 'Finish', value: 'Matte lamination' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '350 gsm card, soft-touch laminate',
        leadTime: '4–6 working days',
        moq: '100 pieces per design',
        image: '/images/products/menu.png',
      },
      {
        slug: 'salon-product-labels',
        name: 'Product Labels & Stickers',
        category: 'Labels',
        summary: 'Labels for in-house products, jars, bottles and retail shelves.',
        description:
          'Waterproof labels for oils, creams and retail products, with die-cut shapes and a consistent label system across the range.',
        specs: [
          { label: 'Format', value: 'Roll or sheet labels' },
          { label: 'Sizes', value: '30–100 mm' },
          { label: 'Finish', value: 'Waterproof matte' },
          { label: 'Delivery', value: 'Dieline-ready artwork' },
        ],
        materials: 'Waterproof vinyl, paper labels',
        leadTime: '7–10 working days',
        moq: '250 labels per SKU',
        image: '/images/products/labels.png',
      },
      {
        slug: 'salon-social-templates',
        name: 'Social Media Templates',
        category: 'Social',
        summary: 'Feed and story templates for offers, transformations and bookings.',
        description:
          'A template set for before-and-after posts, offers and appointment reminders, built so the team can post consistently without a designer.',
        specs: [
          { label: 'Format', value: 'Templates' },
          { label: 'Sizes', value: '1:1, 4:5, 9:16' },
          { label: 'Finish', value: 'Editable source' },
          { label: 'Delivery', value: 'Template files + guide' },
        ],
        materials: 'Digital deliverables',
        leadTime: '5–8 working days',
        moq: 'Project based',
        image: '/images/products/social.png',
      },
      {
        slug: 'salon-wall-graphics',
        name: 'Salon Wall Graphics & Posters',
        category: 'Interior',
        summary: 'Wall menus, posters and window graphics for the studio interior.',
        description:
          'Interior graphics that make the space feel finished: a wall menu, service posters, window decals and a photo wall.',
        specs: [
          { label: 'Format', value: 'Wall & window graphics' },
          { label: 'Sizes', value: 'A2 to 2400 mm' },
          { label: 'Finish', value: 'Matte vinyl, removable' },
          { label: 'Delivery', value: 'Installation-ready artwork' },
        ],
        materials: 'Removable vinyl, poster paper',
        leadTime: '5–10 working days',
        moq: '1 piece',
        image: '/images/products/poster.png',
      },
    ],
  },
  {
    slug: 'packaging-retail-brands',
    name: 'Packaging & Retail Brands',
    group: 'Retail & Product',
    preview: 'Retail boxes, labels & shopping bags',
    tagline: 'The unboxing is part of the product.',
    summary: 'Retail boxes, labels, shopping bags and brand cards that make products feel worth buying.',
    description:
      'On a shelf or at a doorstep, packaging is the first impression. We design boxes, labels, bags and inserts as one system, with dieline-ready artwork for your production partners.',
    deliverables: ['Retail boxes & sleeves', 'Product labels & stickers', 'Shopping bags & totes', 'Brand cards & inserts', 'Packaging guidelines'],
    image: '/images/industries/packaging.webp',
    serviceSlugs: ['packaging-labels', 'commercial-printing', 'branding-graphic-design'],
    products: [
      {
        slug: 'retail-boxes-sleeves',
        name: 'Retail Boxes & Sleeves',
        category: 'Packaging',
        summary: 'Folding cartons, rigid boxes and sleeves with dieline-ready artwork.',
        description:
          'Packaging structures designed around the product: folding cartons, rigid boxes and sleeves, with artwork prepared to each supplier dieline.',
        specs: [
          { label: 'Format', value: 'Cartons & rigid boxes' },
          { label: 'Sizes', value: '3–5 SKUs' },
          { label: 'Finish', value: 'Digital, flexo, foil' },
          { label: 'Delivery', value: 'Dieline-ready artwork' },
        ],
        materials: 'Kraft board, white card, rigid board',
        leadTime: '10–15 working days',
        moq: '250 pieces per SKU',
        image: '/images/products/packaging.png',
      },
      {
        slug: 'retail-product-labels',
        name: 'Product Labels & Stickers',
        category: 'Labels',
        summary: 'Labels and stickers for jars, bottles, pouches and boxes.',
        description:
          'A label system that keeps every SKU recognisable: die-cut shapes, clear information hierarchy and print-ready files for roll or sheet labels.',
        specs: [
          { label: 'Format', value: 'Roll or sheet labels' },
          { label: 'Sizes', value: '30–120 mm' },
          { label: 'Finish', value: 'Matte, gloss, waterproof' },
          { label: 'Delivery', value: 'Dieline-ready artwork' },
        ],
        materials: 'Paper, vinyl, transparent film',
        leadTime: '7–10 working days',
        moq: '250 labels per SKU',
        image: '/images/products/labels.png',
      },
      {
        slug: 'retail-shopping-bags',
        name: 'Shopping Bags & Totes',
        category: 'Bags',
        summary: 'Paper bags and canvas totes that carry the brand out of the store.',
        description:
          'Retail bags in kraft or white paper, plus canvas totes for repeat customers. Rope or ribbon handles, one or two spot colours.',
        specs: [
          { label: 'Format', value: 'Paper bag / tote' },
          { label: 'Sizes', value: '3 bag sizes' },
          { label: 'Finish', value: 'Screen print or flexo' },
          { label: 'Delivery', value: 'Artwork + placement guide' },
        ],
        materials: 'Kraft paper, 12 oz canvas',
        leadTime: '10–15 working days',
        moq: '250 bags',
        image: '/images/products/tote.png',
      },
      {
        slug: 'retail-brand-cards-inserts',
        name: 'Brand Cards & Inserts',
        category: 'Cards',
        summary: 'Thank-you cards, care cards and inserts that finish the unboxing.',
        description:
          'Small printed pieces that add care to every order: thank-you cards, care instructions, discount cards and inserts sized to the box.',
        specs: [
          { label: 'Format', value: 'Cards & inserts' },
          { label: 'Sizes', value: 'A6 / 90 × 54 mm' },
          { label: 'Finish', value: 'Matte, soft-touch' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '300–400 gsm card',
        leadTime: '4–7 working days',
        moq: '250 cards',
        image: '/images/products/business-cards.png',
      },
    ],
  },
  {
    slug: 'local-service-businesses',
    name: 'Local Service Businesses',
    group: 'Business & Property',
    preview: 'Shopfront signage, uniforms & job sheets',
    tagline: 'Look established in your neighbourhood.',
    summary: 'Shopfront signage, uniforms, business cards and job sheets for local service businesses.',
    description:
      'For a local business, trust is built on the street. A clear sign, a tidy uniform and a professional job sheet tell customers they are in good hands. We design the practical set that runs the business day to day.',
    deliverables: ['Shopfront signage', 'Uniforms & workwear', 'Business cards & flyers', 'Job sheets & invoice books', 'Vehicle graphics'],
    image: '/images/industries/local-services.png',
    serviceSlugs: ['signage-wayfinding', 'custom-apparel-merchandise', 'commercial-printing'],
    products: [
      {
        slug: 'local-shopfront-signage',
        name: 'Shopfront Signage & Boards',
        category: 'Signage',
        summary: 'Shop signs, lightboxes and window graphics that are readable from across the street.',
        description:
          'Signage designed for real viewing distances: shopfront boards, lightboxes, window vinyl and pavement signs, with installation-ready artwork.',
        specs: [
          { label: 'Format', value: 'Shopfront & window' },
          { label: 'Sizes', value: 'Up to 3000 mm' },
          { label: 'Finish', value: 'Acrylic, flex, vinyl' },
          { label: 'Delivery', value: 'Installation-ready artwork' },
        ],
        materials: 'Acrylic, aluminium composite, vinyl',
        leadTime: '7–12 working days',
        moq: '1 piece',
        image: '/images/products/signage.png',
      },
      {
        slug: 'local-uniforms-workwear',
        name: 'Uniforms & Workwear',
        category: 'Uniforms',
        summary: 'Tees, polos, caps and aprons with a clean, durable brand mark.',
        description:
          'Workwear that survives the job: embroidered polos, printed tees, caps and aprons, with a size sheet for easy reordering.',
        specs: [
          { label: 'Format', value: 'Polos, tees, caps' },
          { label: 'Sizes', value: 'S–3XL' },
          { label: 'Finish', value: 'Embroidery or screen print' },
          { label: 'Delivery', value: 'Artwork + size sheet' },
        ],
        materials: 'Cotton pique, 180 gsm cotton',
        leadTime: '10–15 working days',
        moq: '25 pieces per design',
        image: '/images/products/apparel.png',
      },
      {
        slug: 'local-business-cards-flyers',
        name: 'Business Cards & Flyers',
        category: 'Cards',
        summary: 'Cards, flyers and offer leaflets that are easy to hand out.',
        description:
          'Practical print for local marketing: business cards, A5 flyers and offer leaflets, prepared for quick reprints.',
        specs: [
          { label: 'Format', value: '90 × 54 mm / A5' },
          { label: 'Sizes', value: 'Card, flyer, leaflet' },
          { label: 'Finish', value: 'Matte or gloss' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '350–400 gsm card, 130 gsm flyer',
        leadTime: '3–6 working days',
        moq: '100 cards / 250 flyers',
        image: '/images/products/business-cards.png',
      },
      {
        slug: 'local-job-sheets-invoices',
        name: 'Job Sheets & Invoice Books',
        category: 'Forms',
        summary: 'Job sheets, estimate pads and invoice books for daily operations.',
        description:
          'Carbonless duplicate books for jobs, estimates and invoices, with your branding and fields laid out for how the team actually works.',
        specs: [
          { label: 'Format', value: 'A4 / A5 pads' },
          { label: 'Sizes', value: '50–100 sets per book' },
          { label: 'Finish', value: 'Carbonless duplicate' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '70 gsm bond, carbonless paper',
        leadTime: '5–8 working days',
        moq: '10 books',
        image: '/images/products/forms.png',
      },
    ],
  },
  {
    slug: 'real-estate-property',
    name: 'Real Estate & Property',
    group: 'Business & Property',
    preview: 'Property brochures, site boards & agent cards',
    tagline: 'Property that looks as good on paper as it does in person.',
    summary: 'Property brochures, site boards, agent cards and listing websites for developers and agents.',
    description:
      'Buyers and tenants decide quickly. A well-produced brochure, a clear site board and a clean listing page make a property feel credible before the first visit.',
    deliverables: ['Property brochures', 'Site boards & project signage', 'Agent cards & stationery', 'Listing websites', 'Floor plan layouts'],
    image: '/images/industries/realestate.webp',
    serviceSlugs: ['branding-graphic-design', 'outdoor-hoardings', 'digital-ui-ux'],
    products: [
      {
        slug: 'property-brochures',
        name: 'Property Brochures & Floor Plans',
        category: 'Brochure',
        summary: 'Project brochures with floor plans, amenities and location maps.',
        description:
          'A brochure that sells the property: hero photography, floor plans, specifications and location details, laid out for both the sales office and digital sharing.',
        specs: [
          { label: 'Format', value: 'A4 booklet' },
          { label: 'Sizes', value: '8–32 pages' },
          { label: 'Finish', value: 'Perfect bound or saddle-stitched' },
          { label: 'Delivery', value: 'Print-ready PDF + proof' },
        ],
        materials: '250 gsm cover, 150 gsm inner pages',
        leadTime: '8–12 working days',
        moq: '100 copies',
        image: '/images/products/brochure.png',
      },
      {
        slug: 'property-site-boards',
        name: 'Site Boards & Project Signage',
        category: 'Signage',
        summary: 'Large-format site boards, hoardings and direction signs for projects.',
        description:
          'Site hoardings, project boards and direction signs that stay legible from the road and look good in launch photography.',
        specs: [
          { label: 'Format', value: 'Large format' },
          { label: 'Sizes', value: 'Up to 20 ft' },
          { label: 'Finish', value: 'Flex, vinyl, ACP' },
          { label: 'Delivery', value: 'Installation-ready artwork' },
        ],
        materials: 'Flex banner, aluminium composite',
        leadTime: '5–10 working days',
        moq: '1 piece',
        image: '/images/products/signage.png',
      },
      {
        slug: 'property-agent-cards',
        name: 'Agent Cards & Stationery',
        category: 'Cards',
        summary: 'Agent business cards, letterheads and presentation folders.',
        description:
          'Personal branding for the sales team: agent cards, letterheads, presentation folders and notepads on one consistent grid.',
        specs: [
          { label: 'Format', value: '90 × 54 mm / A4' },
          { label: 'Sizes', value: 'Card, letterhead, folder' },
          { label: 'Finish', value: 'Soft-touch, spot UV' },
          { label: 'Delivery', value: 'Print-ready PDF' },
        ],
        materials: '400 gsm card, 300 gsm folder',
        leadTime: '4–7 working days',
        moq: '100 cards per agent',
        image: '/images/products/business-cards.png',
      },
      {
        slug: 'property-listing-website',
        name: 'Property Website & Listings',
        category: 'Web',
        summary: 'A listing website with search, floor plans and enquiry forms.',
        description:
          'Responsive listing pages and a project microsite: searchable properties, image galleries, floor plans and enquiry forms, designed to match the brochure.',
        specs: [
          { label: 'Format', value: 'Responsive web design' },
          { label: 'Sizes', value: 'Desktop, tablet, mobile' },
          { label: 'Finish', value: 'Design system + specs' },
          { label: 'Delivery', value: 'Figma source + handoff' },
        ],
        materials: 'Digital deliverables',
        leadTime: '2–4 weeks',
        moq: 'Project based',
        image: '/images/products/web.png',
      },
    ],
  },
]

export type ProductWithIndustry = Product & {
  industrySlug: string
  industryName: string
}

export const ALL_PRODUCTS: ProductWithIndustry[] = INDUSTRIES.flatMap((industry) =>
  industry.products.map((product) => ({
    ...product,
    industrySlug: industry.slug,
    industryName: industry.name,
  })),
)

export const INDUSTRY_GROUPS = Array.from(new Set(INDUSTRIES.map((industry) => industry.group)))

export function getIndustries(): Industry[] {
  return INDUSTRIES
}

export function getFeaturedIndustries(): Industry[] {
  return INDUSTRIES.filter((industry) => industry.featured)
}

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug)
}

export function getProduct(slug: string): { product: Product; industry: Industry } | undefined {
  for (const industry of INDUSTRIES) {
    const product = industry.products.find((item) => item.slug === slug)
    if (product) return { product, industry }
  }
  return undefined
}

export function getRelatedProducts(industry: Industry, excludeSlug: string): Product[] {
  return industry.products.filter((product) => product.slug !== excludeSlug).slice(0, 3)
}

export function getOtherIndustries(slug: string, limit = 3): Industry[] {
  const index = INDUSTRIES.findIndex((industry) => industry.slug === slug)
  if (index === -1) return INDUSTRIES.slice(0, limit)
  return Array.from({ length: Math.min(limit, INDUSTRIES.length - 1) }, (_, offset) => {
    return INDUSTRIES[(index + offset + 1) % INDUSTRIES.length]
  })
}

export function getProductsBySlugs(slugs: string[]): ProductWithIndustry[] {
  const wanted = new Set(slugs)
  return ALL_PRODUCTS.filter((product) => wanted.has(product.slug))
}
