export type PageRoute = 'home' | 'about' | 'products' | 'customers' | 'contact';

export interface NavItem {
  id: PageRoute;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products & Capabilities' },
  { id: 'customers', label: 'Our Customers' },
  { id: 'contact', label: 'Contact Us' },
];

export const COMPANY = {
  name: 'SRI MUGAMBIGAI INDUSTRIES',
  shortName: 'Sri Mugambigai Industries',
  footerCopyrightName: 'Sri Mugambigai Enterprises',
  description:
    'Manufacturer of industrial components in plastics, Bakelite, metal press components and assemblies, along with customised engineering components.',
  experienceYears: 30,
  experienceLabel: 'Over 30 years',
  employeesCount: 10,
  employeesLabel: '10+',
  logoPath: '/assets/logo_clean.png',
  heroBgPath: '/assets/hero_bg.webp',
  email: 'srimugambigaiindustries@gmail.com',
  phones: [
    { display: '73059 53772', tel: '+917305953772' },
    { display: '97890 79562', tel: '+919789079562' },
  ],
  whatsappNumber: '917305953772',
  officeAddress: 'No. 13A, Velmurugan Nagar, Hasthinapuram, Chennai – 600064.',
  companyAddress:
    'No. 116, Perumal Nagar, Tirumudivakkam, Chennai – 600132, Tamil Nadu.',
  companyMapsEmbedUrl:
    'https://maps.google.com/maps?q=No.%20116%2C%20Perumal%20Nagar%2C%20Tirumudivakkam%2C%20Chennai%20600132%2C%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed',
  companyMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+116,+Perumal+Nagar,+Tirumudivakkam,+Chennai+600132,+Tamil+Nadu',
  management: [
    {
      role: 'Founder',
      name: 'P.R. Vijaya Kumar',
      note: 'Established the foundation of Sri Mugambigai Industries with a focus on dependable industrial component manufacturing.',
    },
    {
      role: 'Co-founder',
      name: 'Prasanna Vijayakumar',
      note: 'Co-founded the organisation and remains actively involved in ongoing leadership and customer coordination.',
    },
    {
      role: 'Current Owner / Proprietor',
      name: 'P.V. Vinodh Kumar',
      note: 'Leads daily operations, manufacturing execution, and long-term continuity across tooling and production.',
    },
    {
      role: 'Current Management',
      name: 'P.V. Vinodh Kumar and Prasanna Vijayakumar',
      note: 'Jointly guiding client relationships, requirement execution, and steady operational stewardship.',
    },
  ],
  developerCredit: 'PAIRODE',
} as const;

export const CAPABILITIES = {
  toolMaking: {
    title: 'Tool Making',
    note: 'Manufactured according to customer drawings and requirements, including complex requirements.',
    items: [
      {
        name: 'Press Component Tools',
        detail: 'Custom tooling developed for sheet-metal blanking, piercing, bending, and forming requirements per drawing.',
      },
      {
        name: 'Plastic Injection Moulding Tools',
        detail: 'Injection moulds built to customer component geometry and production requirements.',
      },
      {
        name: 'Bakelite Tools',
        detail: 'Dedicated moulding tools suited for thermoset Bakelite industrial component requirements.',
      },
      {
        name: 'Deep Drawing Tools',
        detail: 'Draw tooling engineered to shape metallic cups, shells, and formed geometries according to drawings.',
      },
    ],
  },
  precisionComponents: {
    title: 'Precision Components',
    note: 'Manufacturing is according to customer drawings and requirements.',
    items: [
      {
        name: 'Press Components',
        detail: 'Metal pressed parts and assemblies manufactured for varied industrial specifications.',
      },
      {
        name: 'Plastic Injection Moulding Components',
        detail: 'Custom moulded plastic parts produced in line with supplied drawings and requirements.',
      },
      {
        name: 'CNC Components',
        detail: 'Machined industrial components produced to customer-specified shapes and profiles.',
      },
      {
        name: 'Deep Drawing Components',
        detail: 'Deep drawn metal components formed cleanly to match customer requirements.',
      },
    ],
  },
} as const;

export const MATERIAL_DOMAINS = [
  {
    index: '01',
    title: 'Plastics',
    summary:
      'Custom injection-moulded plastic components produced against customer drawings for dependable assembly fit and consistent form.',
  },
  {
    index: '02',
    title: 'Bakelite',
    summary:
      'Thermoset Bakelite components and dedicated tooling crafted for specialised industrial applications and custom geometries.',
  },
  {
    index: '03',
    title: 'Metal Press & Assemblies',
    summary:
      'Metal press components, deep drawn parts, CNC components, and custom engineering assemblies manufactured to specification.',
  },
] as const;

export const TRUST_PILLARS = [
  {
    index: '01',
    title: 'Over Three Decades of Continuity',
    description:
      'More than 30 years in industrial manufacturing reflects steady, repeat execution built across generations of leadership.',
  },
  {
    index: '02',
    title: 'Built Strictly to Customer Drawings',
    description:
      'Every tool and component is produced against your specific drawings and requirements — including complex profiles.',
  },
  {
    index: '03',
    title: 'Tool Making & Production Together',
    description:
      'Bringing tooling development and component manufacturing under one roof simplifies coordination and maintains alignment.',
  },
  {
    index: '04',
    title: 'Direct Management Accountability',
    description:
      'With hands-on leadership by the current management, enquiries and production schedules stay clear and responsive.',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Drawing & Requirement Review',
    description: 'Share your component drawings, material preferences, and quantity requirements for practical review.',
  },
  {
    step: '02',
    title: 'Tool Development',
    description: 'Custom tools are made in alignment with your drawing geometry, including complex tooling requirements.',
  },
  {
    step: '03',
    title: 'Sample & Alignment',
    description: 'Initial component output is reviewed against your drawing and functional expectations before full run.',
  },
  {
    step: '04',
    title: 'Production & Supply',
    description: 'Components and assemblies are manufactured consistently and coordinated directly from our Chennai facility.',
  },
] as const;

export const MARQUEE_CAPABILITIES = [
  'Press Component Tools',
  'Plastic Injection Moulding Tools',
  'Bakelite Tools',
  'Deep Drawing Tools',
  'Press Components',
  'Plastic Injection Moulding Components',
  'CNC Components',
  'Deep Drawing Components',
] as const;

export const CUSTOMERS = [
  'LHSS',
  'ARO-SAK',
  'PREMIER',
  'SUJAN',
  'MYUNG HWA',
  'MM FORGINGS',
] as const;

export const CUSTOMER_COMMITMENTS = [
  {
    title: 'Drawing-Led Execution',
    description: 'Manufacturing aligns closely with customer drawings and technical requirements rather than off-the-shelf substitutes.',
  },
  {
    title: 'Multi-Process Coordination',
    description: 'Supporting plastics, Bakelite, metal pressing, deep drawing, CNC, and assemblies reduces vendor handoffs.',
  },
  {
    title: 'Direct Communication',
    description: 'Work directly with our leadership and team in Chennai for clear status updates and practical turnaround.',
  },
] as const;

export const ENQUIRY_SUBJECTS = [
  'Press Components',
  'Plastic / Bakelite',
  'CNC Components',
  'Deep Drawing',
  'Tool Making',
  'General Enquiry',
] as const;

export const HOME_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Drawing-Led Engineering',
    description:
      'Every component and tool starts directly from customer drawings — matching required geometries, functional fit, and complex custom profiles.',
  },
  {
    index: '02',
    title: 'Integrated Tooling & Production',
    description:
      'Coordinating tool development and component production under one roof shortens feedback loops and keeps dimensional intent consistent.',
  },
  {
    index: '03',
    title: 'Multi-Material Capability',
    description:
      'Working across engineering plastics, Bakelite, sheet metal pressing, deep drawing, and CNC machining supports diverse industrial assemblies.',
  },
] as const;

export const COMPONENT_FORMATS = [
  {
    title: 'Flat Pressed & Stamped Geometries',
    note: 'Custom pierced, blanked, and formed metal & insulating profiles produced to drawing.',
    tag: 'Press & Insulating',
  },
  {
    title: 'Drawn Shells & Formed Enclosures',
    note: 'Deep drawn metallic cups and contoured shells shaped for consistent assembly seating.',
    tag: 'Deep Drawing',
  },
  {
    title: 'Precision Machined Parts & Sleeves',
    note: 'Turned and machined sleeves, collars, pins, and fittings made to customer requirements.',
    tag: 'CNC Components',
  },
  {
    title: 'Moulded Plastic & Bakelite Parts',
    note: 'Custom injection-moulded plastic and thermoset Bakelite parts built from dedicated moulds.',
    tag: 'Plastics & Bakelite',
  },
] as const;

export const SUPPLY_STANDARDS = [
  {
    index: '01',
    title: 'Consistent Repeat Supply',
    description:
      'Components are manufactured against approved drawings and samples so subsequent supply batches remain aligned with buyer expectations.',
  },
  {
    index: '02',
    title: 'Drawing Confidentiality',
    description:
      'Customer drawings, component specifications, and bespoke tooling requirements are handled carefully and strictly for assigned production.',
  },
  {
    index: '03',
    title: 'Flexible Order Coordination',
    description:
      'Direct communication with our manufacturing team helps align production planning, tooling readiness, and practical dispatch schedules.',
  },
  {
    index: '04',
    title: 'Consolidated Multi-Process Vendor',
    description:
      'Sourcing plastics, Bakelite, metal press, deep drawn, and CNC parts together simplifies vendor management for industrial supply chains.',
  },
] as const;

export interface ProductPlate {
  id: number;
  plateNumber: string;
  src: string;
  alt: string;
}

export const PRODUCT_PLATES: ProductPlate[] = Array.from({ length: 10 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: i + 1,
    plateNumber: num,
    src: `/assets/products/product_${num}.webp`,
    alt: `Sri Mugambigai Industries product photograph ${num}`,
  };
});
