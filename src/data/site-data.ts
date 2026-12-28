// ============================================================
// Vishal Digital Print — Central Static Site Configuration
// Update phone, email, address, and map URL here to customize.
// ============================================================

export const SITE_CONFIG = {
  brandName: "Vishal Digital Print",
  tagline: "Xerox & Plan Xerox",
  phoneDisplay: "+91 99040 03220",
  phoneHref: "tel:+919904003220",
  whatsappNumber: "919904003220", // Country code + number without + or spaces
  email: "vxerox55@gmail.com",
  emailHref: "mailto:vxerox55@gmail.com",
  addressLine1: "FF-9, Malabar County-2, Nr. Million Park",
  addressLine2: "Behind Nirma University, Nr. Vaishnodevi Circle",
  cityStatePin: "Ahmedabad, Gujarat",
  hours: "Mon – Sat: 9:00 AM – 8:30 PM",
  hoursSunday: "Sunday: Closed (Urgent bulk jobs by appointment)",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Malabar+County+2+Near+Nirma+University+Vaishnodevi+Circle+Ahmedabad&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Malabar+County+2+Near+Nirma+University+Vaishnodevi+Circle+Ahmedabad",
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export interface PaperSizeSpec {
  id: "A0" | "A1" | "A2" | "A3" | "A4";
  label: string;
  widthMm: number;
  heightMm: number;
  widthIn: string;
  heightIn: string;
  areaSqM: string;
  commonScales: string;
  idealFor: string;
  paperStocks: string;
  deliveryFormat: string;
  accentColor: string;
  sheetNumber: string;
  relativeToA4: string;
}

// ISO 216 Standard Sizes (displayed in landscape orientation for architectural sheets)
export const PAPER_SIZES: PaperSizeSpec[] = [
  {
    id: "A0",
    label: "A0 Full Master Sheet",
    widthMm: 1189,
    heightMm: 841,
    widthIn: "46.8",
    heightIn: "33.1",
    areaSqM: "1.00 m²",
    commonScales: "1:50, 1:100, 1:200",
    idealFor:
      "Master site plans, municipal sanction submissions, commercial building floor plans, highway & civil engineering layouts.",
    paperStocks: "80 GSM Bond · 100 GSM Matte · Tracing Film",
    deliveryFormat: "Rolled in protective sleeve or standard A4 folder-fold",
    accentColor: "#00AEEF",
    sheetNumber: "ISO-00",
    relativeToA4: "16 × A4",
  },
  {
    id: "A1",
    label: "A1 Standard Architectural",
    widthMm: 841,
    heightMm: 594,
    widthIn: "33.1",
    heightIn: "23.4",
    areaSqM: "0.50 m²",
    commonScales: "1:50, 1:100",
    idealFor:
      "Residential house floor plans, structural column grids, MEP drawings, interior elevations, and client presentation boards.",
    paperStocks: "80 GSM Bond · 100 GSM Coated · Tracing",
    deliveryFormat: "Rolled in tube or neatly hand-folded to A4",
    accentColor: "#0B192C",
    sheetNumber: "ISO-01",
    relativeToA4: "8 × A4",
  },
  {
    id: "A2",
    label: "A2 Working Drawing",
    widthMm: 594,
    heightMm: 420,
    widthIn: "23.4",
    heightIn: "16.5",
    areaSqM: "0.25 m²",
    commonScales: "1:20, 1:50",
    idealFor:
      "Kitchen & joinery details, stair sections, electrical layouts, plumbing schematics, and on-site contractor reference sets.",
    paperStocks: "80 GSM Bond · 120 GSM Heavy Matte",
    deliveryFormat: "Flat-packed, rolled, or folded for jobsite binders",
    accentColor: "#EC008C",
    sheetNumber: "ISO-02",
    relativeToA4: "4 × A4",
  },
  {
    id: "A3",
    label: "A3 Review & Check Set",
    widthMm: 420,
    heightMm: 297,
    widthIn: "16.5",
    heightIn: "11.7",
    areaSqM: "0.125 m²",
    commonScales: "Reduced half-scale / 1:100",
    idealFor:
      "Architect desk markups, redline revisions, spiral-bound tender dossiers, 3D elevation previews, and project reports.",
    paperStocks: "80–170 GSM Matte · Glossy Laser",
    deliveryFormat: "Flat stack or spiral/wire bound portfolio",
    accentColor: "#D99B00",
    sheetNumber: "ISO-03",
    relativeToA4: "2 × A4",
  },
  {
    id: "A4",
    label: "A4 Specification Sheet",
    widthMm: 297,
    heightMm: 210,
    widthIn: "11.7",
    heightIn: "8.3",
    areaSqM: "0.062 m²",
    commonScales: "1:1 Details & Schedules",
    idealFor:
      "BOQ tables, door/window schedules, soil & structural calculation reports, tender documents, and thesis submissions.",
    paperStocks: "75–300 GSM Bond · Coated · Textured",
    deliveryFormat: "Collated sets, comb/spiral/hardcover binding",
    accentColor: "#0084B8",
    sheetNumber: "ISO-04",
    relativeToA4: "1 × A4",
  },
];

export interface PlanSpecialty {
  code: string;
  title: string;
  description: string;
  specs: string;
}

export const PLAN_SPECIALTIES: PlanSpecialty[] = [
  {
    code: "PL-01",
    title: "Architectural Drawings",
    description:
      "Razor-sharp line weights and accurate scale fidelity for concept layouts, working drawings, sections, and approval sets.",
    specs: "True 1:1 Scale · 2400 dpi",
  },
  {
    code: "PL-02",
    title: "Residential House Plans",
    description:
      "Clear, easy-to-read floor plans, Vastu layouts, and front elevations ready for engineers, contractors, and homeowners.",
    specs: "A2 / A1 / A0 · Flat or Rolled",
  },
  {
    code: "PL-03",
    title: "Engineering & Structural",
    description:
      "Foundation plans, RCC beam schedules, MEP ducting, and electrical schematics printed with high-contrast precision.",
    specs: "B&W & Colour Zoning · Bulk Sets",
  },
  {
    code: "PL-04",
    title: "Direct CAD Plotting",
    description:
      "Print straight from PDF, DWG, or DXF with custom CTB/line-weight preservation and exact margin registration.",
    specs: "PDF · DWG · DXF Ready",
  },
  {
    code: "PL-05",
    title: "Colour & Monochrome Sets",
    description:
      "Choose deep archival black-and-white lines for site copies or calibrated CMYK colour plots for client reviews.",
    specs: "Pigment Ink · Smudge Resistant",
  },
  {
    code: "PL-06",
    title: "Folding & Submission Ready",
    description:
      "Standard architectural accordion folding, title-block alignment, protective rolls, and duplicate municipal sets.",
    specs: "Same-Hour Turnaround",
  },
];

export interface SecondaryServiceItem {
  number: string;
  title: string;
  detail: string;
  specTag: string;
}

export const DIGITAL_SERVICES: SecondaryServiceItem[] = [
  {
    number: "01",
    title: "Xerox & Photocopy",
    detail: "High-speed B&W and colour copying for bulk sets, office records, legal files, and site documentation.",
    specTag: "A4 / A3 / Legal",
  },
  {
    number: "02",
    title: "Colour Laser Printing",
    detail: "Sharp presentations, brochures, architectural renders, and marketing handouts on crisp coated stock.",
    specTag: "Up to 300 GSM",
  },
  {
    number: "03",
    title: "Ammonia Printing",
    detail: "Traditional blueprint ammonia reproduction for tracing-paper master drawings and durable site reference copies.",
    specTag: "Classic Blue / Sepia",
  },
  {
    number: "04",
    title: "Large-Format & Doc Scanning",
    detail: "High-resolution archiving of oversized blueprints, maps, fragile old plans, and multi-page office files.",
    specTag: "Up to A0 Width",
  },
  {
    number: "05",
    title: "Lamination",
    detail: "Matte and gloss protective thermal pouches and wide-format roll lamination for maps, charts, and ID cards.",
    specTag: "ID to A0",
  },
  {
    number: "06",
    title: "Spiral & Wire Binding",
    detail: "Clean plastic spiral, twin-loop wire-O, and transparent cover finishing for tenders, manuals, and portfolios.",
    specTag: "Flat-Lay Finish",
  },
  {
    number: "07",
    title: "Thesis Printing & Hard Binding",
    detail: "Gold-foil stamped hardcover thesis books, exact margin calibration, and premium cotton-bond interior pages.",
    specTag: "University Standard",
  },
  {
    number: "08",
    title: "Custom Stamp Making",
    detail: "Self-inking pre-inked stamps, architect seal stamps, notary marks, and company signature blocks made fast.",
    specTag: "Same-Day Ready",
  },
];

export const ECO_SERVICES: SecondaryServiceItem[] = [
  {
    number: "01",
    title: "Flex Banners",
    detail: "Weather-resistant frontlit and blackout flex banners with clean reinforced hems and metal eyelets for site hoardings.",
    specTag: "Outdoor Grade",
  },
  {
    number: "02",
    title: "Vinyl Printing",
    detail: "Smooth matte and gloss self-adhesive vinyl for glass branding, wall murals, signage panels, and project boards.",
    specTag: "Cut & Mounted",
  },
  {
    number: "03",
    title: "Canvas Printing",
    detail: "Rich, glare-free woven cotton canvas prints for architectural renders, studio interiors, and presentation galleries.",
    specTag: "Gallery Matte",
  },
  {
    number: "04",
    title: "Posters",
    detail: "Vibrant high-DPI eco-solvent posters for exhibitions, launches, site notices, and studio pin-up walls.",
    specTag: "A2 / A1 / Custom",
  },
  {
    number: "05",
    title: "Roll-up Standees",
    detail: "Portable aluminum retractable standees with non-curl matte media and padded carry bag for events and sales offices.",
    specTag: "6×3 ft & 6×2.5 ft",
  },
  {
    number: "06",
    title: "Foam Sheets (Sunboard)",
    detail: "Rigid lightweight foam-board mounting for exhibition presentations, site branding panels, and indoor direction signs.",
    specTag: "3mm / 5mm / 8mm",
  },
  {
    number: "07",
    title: "One Way Vision",
    detail: "Perforated window film displaying crisp exterior graphics while keeping natural daylight and visibility from inside.",
    specTag: "Glass Facades",
  },
  {
    number: "08",
    title: "Backlit Printing",
    detail: "High-density translucent backlit film engineered for glowing lightboxes, signage fascias, and architectural displays.",
    specTag: "True Color Glow",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    code: "FILE",
    title: "Share File",
    description:
      "Send your PDF, DWG, DXF, or print-ready document directly over WhatsApp, email, or walk in with a USB drive.",
    meta: "PDF · DWG · DXF · CDR · JPG",
    accent: "#00AEEF",
  },
  {
    step: "02",
    code: "SPEC",
    title: "Select Size & Stock",
    description:
      "Confirm A0 to A4 sheet size, scale check, colour or monochrome output, paper GSM, and rolling or folding preference.",
    meta: "A0 – A4 · Scale Verified",
    accent: "#EC008C",
  },
  {
    step: "03",
    code: "PLOT",
    title: "Precision Print",
    description:
      "Our calibrated wide-format plotters and digital presses run a quick pre-flight check before printing every sheet cleanly.",
    meta: "2400 dpi · Colour Calibrated",
    accent: "#D99B00",
  },
  {
    step: "04",
    code: "HAND",
    title: "Collect Ready Sets",
    description:
      "Pick up neatly rolled tubes, accurately folded drawing sets, or bound dossiers right at our counter—ready for the site.",
    meta: "Same-Hour Urgent Service",
    accent: "#0B192C",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: "01",
    metric: "1:1",
    unit: "TRUE SCALE",
    title: "Uncompromising Precision",
    description:
      "Every architectural plot and structural grid is calibrated against exact millimetre tolerances so scale rulers always match on the sheet.",
  },
  {
    index: "02",
    metric: "2400",
    unit: "DPI OUTPUT",
    title: "Crisp Studio Quality",
    description:
      "Pigment-based inks and heavyweight archival bond paper keep fine hatch marks razor-sharp, smudge-free, and fade-resistant on active sites.",
  },
  {
    index: "03",
    metric: "A0–A4",
    unit: "TRANSPARENT",
    title: "Affordable Pricing",
    description:
      "Honest per-square-foot and per-sheet pricing with fair volume rates for architects, civil contractors, students, and builders.",
  },
  {
    index: "04",
    metric: "<1 HR",
    unit: "TURNAROUND",
    title: "Fast Reliable Service",
    description:
      "Dedicated wide-format plotters running in parallel mean urgent municipal submissions and last-minute tender sets stay right on schedule.",
  },
];

export interface GalleryItem {
  id: string;
  category: "Plan Printing" | "Digital Printing" | "Eco Printing";
  title: string;
  caption: string;
  spec: string;
  image: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    category: "Plan Printing",
    title: "Large-Format Plotter Run",
    caption: "Residential house floor plan exiting our calibrated wide-format architectural plotter.",
    spec: "A0 · 90 GSM Bond · Pigment Black",
    image: "/images/hero-plotter.webp",
    featured: true,
  },
  {
    id: "gal-2",
    category: "Plan Printing",
    title: "Rolled & Flat Blueprint Sets",
    caption: "Matched duplicate submission sets neatly rolled alongside flat master drafting sheets.",
    spec: "A0 & A1 · Municipal Submission Set",
    image: "/images/plan-rolled-blueprints.webp",
  },
  {
    id: "gal-3",
    category: "Plan Printing",
    title: "CAD Line Weight & CMYK Proof",
    caption: "Close-up verification of cross-hatching, dimension ticks, and registration strip calibration.",
    spec: "2400 dpi · Colour Coded CAD",
    image: "/images/plan-cad-detail.webp",
  },
  {
    id: "gal-4",
    category: "Plan Printing",
    title: "House Elevation & Site Layouts",
    caption: "Multi-sheet residential elevations and structural cross-sections prepared for site review.",
    spec: "A1 Series · Matte Drafting Stock",
    image: "/images/gallery-house-elevation.webp",
  },
  {
    id: "gal-5",
    category: "Digital Printing",
    title: "Digital Colour Laser Press",
    caption: "High-speed commercial press output for crisp architectural presentations and reports.",
    spec: "A3 / A4 · Coated Matte 170 GSM",
    image: "/images/service-digital-press.webp",
  },
  {
    id: "gal-6",
    category: "Eco Printing",
    title: "Wide-Format Eco Vinyl Print",
    caption: "Rich outdoor-grade vinyl graphics and exhibition banners printed with low-odour eco inks.",
    spec: "Eco-Solvent · Weather Resistant",
    image: "/images/service-eco-printing.webp",
  },
  {
    id: "gal-7",
    category: "Eco Printing",
    title: "Roll-Up Standee & Backlit Signage",
    caption: "Clean aluminum retractable display and crisp backlit graphics for studio lobbies and expos.",
    spec: "6×3 ft Matte · Backlit Film",
    image: "/images/gallery-standee-signage.webp",
  },
  {
    id: "gal-8",
    category: "Digital Printing",
    title: "Hardcover Thesis & Spiral Finishing",
    caption: "Navy foil-stamped bound thesis books, wire-O architectural booklets, and custom stamp kits.",
    spec: "Hardcover · Spiral · Ammonia Tube",
    image: "/images/gallery-thesis-binding.webp",
  },
];
