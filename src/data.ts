import { ProductCategory } from './types';

export const WHY_CHOOSE_US = [
  {
    id: "wcu-1",
    iconName: "Award",
    title: "30+ Years Of Experience",
    description: "Decades of experience in trading & manufacturing scientific supplies with unmatched knowledge."
  },
  {
    id: "wcu-2",
    iconName: "Building2",
    title: "Trusted by Leading Institutions",
    description: "Proud partners with DU, JNU, Dabur, Patanjali & many more renowned organisations."
  },
  {
    id: "wcu-3",
    iconName: "LayoutGrid",
    title: "Comprehensive Product Range",
    description: "From basic glassware to advanced instruments — one supplier for every laboratory requirement."
  },
  {
    id: "wcu-4",
    iconName: "ShieldCheck",
    title: "ISO 9001 Certified Quality",
    description: "Global standards ensuring precision, reliability, and consistency in every product."
  },
  {
    id: "wcu-5",
    iconName: "Truck",
    title: "Affordable & On-Time",
    description: "Competitive pricing backed by a strong supply chain for timely deliveries."
  },
  {
    id: "wcu-6",
    iconName: "Handshake",
    title: "Customer-First Approach",
    description: "Building lasting relationships with repeat clients across India through trust & support."
  }
];

export const INDUSTRIES_WE_SERVE = [
  {
    id: "ind-1",
    iconName: "GraduationCap",
    title: "Academic & Research Institutes",
    description: "Providing reliable laboratory essentials for innovation and discovery."
  },
  {
    id: "ind-2",
    iconName: "Pill",
    title: "Pharmaceuticals & Healthcare",
    description: "Supplying precision instruments and consumables for quality testing and development."
  },
  {
    id: "ind-3",
    iconName: "Dna",
    title: "Biotechnology Companies",
    description: "Enabling advanced research through high-quality labware and equipment."
  },
  {
    id: "ind-4",
    iconName: "FlaskConical",
    title: "Food & Chemical Industries",
    description: "Supporting analysis, formulation, and quality assurance processes."
  },
  {
    id: "ind-5",
    iconName: "Landmark",
    title: "Government & Private R&D Labs",
    description: "Delivering dependable products that meet stringent standards of research and compliance."
  },
  {
    id: "ind-6",
    iconName: "Leaf",
    title: "Environmental & Testing Laboratories",
    description: "Equipment and instruments that ensure environmental monitoring and safety."
  }
];

export const PRODUCT_OVERVIEW = [
  {
    id: "po-1",
    iconName: "ShieldCheck",
    title: "Safety Products",
    description: "Lab safety gear built for everyday protection."
  },
  {
    id: "po-2",
    iconName: "FlaskConical",
    title: "Glassware",
    description: "Precision glassware for accurate, repeatable results."
  },
  {
    id: "po-3",
    iconName: "TestTube2",
    title: "Chemicals & Reagents",
    description: "Quality-tested reagents for research and analysis."
  },
  {
    id: "po-4",
    iconName: "Microscope",
    title: "Laboratory Instruments",
    description: "Reliable instruments for modern scientific work."
  }
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "cat-glassware",
    title: "LABORATORY GLASSWARE",
    items: [
      {
        id: "glass-beakers",
        name: "Beakers",
        iconName: "FlaskConical", // Or we will display local beaker placeholder
        imageSrc: "/src/assets/images/beaker_glassware_1781695677225.jpg"
      },
      {
        id: "glass-test-tubes",
        name: "Test Tubes",
        iconName: "TestTube"
      },
      {
        id: "glass-cylinders",
        name: "Measuring Cylinders",
        iconName: "TestTubes"
      },
      {
        id: "glass-conical-flasks",
        name: "Conical Flasks",
        iconName: "FlaskConical"
      },
      {
        id: "glass-pipettes",
        name: "Pipettes",
        iconName: "Pipette"
      },
      {
        id: "glass-reagent-bottles",
        name: "Reagent Bottles",
        iconName: "Flask2" // will map to local Glass/Bottle icon
      }
    ]
  },
  {
    id: "cat-plasticware",
    title: "LABORATORY PLASTICWARE",
    items: [
      {
        id: "plastic-containers",
        name: "Sample Containers",
        iconName: "Package"
      },
      {
        id: "plastic-centrifuge",
        name: "Centrifuge Tubes",
        iconName: "Container"
      },
      {
        id: "plastic-wash-bottles",
        name: "Wash Bottles",
        iconName: "GlassWater"
      },
      {
        id: "plastic-storage-bottles",
        name: "Storage Bottles",
        iconName: "Archive",
        imageSrc: "/src/assets/images/reagent_bottle_1781695716509.jpg"
      },
      {
        id: "plastic-petri-dishes",
        name: "Petri Dishes",
        iconName: "CircleDot"
      },
      {
        id: "plastic-pipette-tips",
        name: "Pipette Tips",
        iconName: "Columns"
      }
    ]
  },
  {
    id: "cat-consumables",
    title: "LABORATORY CONSUMABLES",
    items: [
      {
        id: "cons-disposable",
        name: "Disposable Lab Products",
        iconName: "Dribbble"
      },
      {
        id: "cons-research",
        name: "Research Consumables",
        iconName: "Sparkles"
      },
      {
        id: "cons-accessories",
        name: "Scientific Accessories",
        iconName: "Wrench"
      }
    ]
  },
  {
    id: "cat-educational",
    title: "EDUCATIONAL LABORATORY SUPPLIES",
    items: [
      {
        id: "edu-supplies",
        name: "Educational Lab Supplies",
        iconName: "GraduationCap"
      },
      {
        id: "edu-demonstration",
        name: "Teaching & Demonstration Materials",
        iconName: "Presentation"
      },
      {
        id: "edu-kits",
        name: "Student Laboratory Kits",
        iconName: "FileSpreadsheet"
      }
    ]
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: "t-1",
    firstName: "Rajesh",
    lastName: "Kumar",
    companyName: "National Research Lab Delhi",
    rating: 5,
    message: "We've sourced glassware from Yukon India for over five years. The durability of their borosilicate products is unmatched, and they always deliver in excellent custom packaging.",
    submittedAt: "2026-04-10"
  },
  {
    id: "t-2",
    firstName: "Anjali",
    lastName: "Sharma",
    companyName: "Priyanka Biotech Corp",
    rating: 5,
    message: "Their ISO 9001 certified range ensures high compliance standards for our pharma testing. Highly professional service and competitive Indian market rates.",
    submittedAt: "2026-05-18"
  },
  {
    id: "t-3",
    firstName: "Vikram",
    lastName: "Singh",
    companyName: "Department of Chemistry, DU",
    rating: 5,
    message: " Yukon India Corporation has been our primary supplier for instructional undergraduate labs. Superior quality plasticware and extremely swift logistics response.",
    submittedAt: "2026-06-01"
  }
];
