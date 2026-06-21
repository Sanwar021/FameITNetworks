// Centralized content for Fame IT Networks.
// All copy below is preserved verbatim from the original design — do not alter wording.

export const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Standards", path: "/standards" },
  { label: "Why Us", path: "/why-us" },
  { label: "Contact", path: "/contact" },
] as const;

export const COMPANY = {
  name: "Fame IT",
  nameLong: "Fame IT Networks",
  tagline: "IT Solutions",
  phone: "479-283-3226",
  phoneHref: "tel:4792833226",
  email: "info@fameitnetworks.com",
  emailHref: "mailto:info@fameitnetworks.com",
  description:
    "Professional IT, structured cabling, and CCTV services — delivered clean, documented, and supportable.",
};

export const FEATURE_CARDS = [
  {
    iconName: "Server",
    title: "Clean Installs",
    description:
      "Every rack organized, every cable labeled. We leave jobsites clean, documented, and ready for your team.",
  },
  {
    iconName: "Shield",
    title: "Security-Ready",
    description:
      "Network design that prioritizes security from the ground up — VLANs, access control, and hardened defaults.",
  },
  {
    iconName: "Camera",
    title: "CCTV Done Right",
    description:
      "IP cameras, NVRs, and remote viewing configured correctly — not just installed. We handle the whole setup.",
  },
  {
    iconName: "CheckSquare",
    title: "No Guessing Later",
    description:
      "Full documentation, cable maps, and test reports so your next tech doesn't start from scratch.",
  },
];

export const SERVICE_AREAS = [
  {
    country: "🇺🇸 United States",
    locations: ["Dallas / Plano, TX", "Houston / Bellaire, TX"],
    color: "#003366",
  },
  {
    country: "🇧🇩 Bangladesh",
    locations: ["Banani, Dhaka", "Greater Dhaka Metro"],
    color: "#0099CC",
  },
];

export const QUICK_FACTS = [
  {
    iconName: "Building2",
    title: "Industries Served",
    items: [
      "Healthcare & Clinics",
      "Hospitality & Hotels",
      "Retail & Restaurants",
      "Corporate Offices",
      "Warehouses & Logistics",
    ],
  },
  {
    iconName: "Wrench",
    title: "Work Style",
    items: [
      "Standards-based installs",
      "Full documentation",
      "Labeled & tested",
      "After-hours available",
      "Multi-site capable",
    ],
  },
  {
    iconName: "Globe",
    title: "Coverage",
    items: [
      "Dallas / Plano TX",
      "Houston / Bellaire TX",
      "Dhaka, Bangladesh",
      "Multi-site coordination",
      "Remote support available",
    ],
  },
];

export const STANDARDS = [
  { name: "Panduit", abbr: "P", color: "#003366", description: "Certified partner", logoSrc: "/logos/panduit.svg" },
  { name: "Cisco", abbr: "C", color: "#0099CC", description: "Networking solutions", logoSrc: "/logos/cisco.svg" },
  { name: "Mitel", abbr: "M", color: "#FF9900", description: "Communications", logoSrc: "/logos/mitel.svg" },
  { name: "PhoneSuite", abbr: "PS", color: "#003366", description: "Hospitality telecom", logoSrc: "/logos/phonesuite.svg" },
  { name: "Vendor-Neutral", abbr: "VN", color: "#0099CC", description: "Open standards", logoSrc: "/logos/vendor-neutral.svg" },
  { name: "HIPAA", abbr: "H", color: "#FF9900", description: "Healthcare compliant", logoSrc: "/logos/hipaa.svg" },
];

export const FEATURED_PROJECTS = [
  {
    title: "Hospitality TV & Network Overhaul",
    description:
      "Complete structured cabling and hospitality TV system for a 120-room hotel in Dallas. Included IP-based IPTV, new CAT6 backbone, and centralized management system.",
    tags: ["Structured Cabling", "Hospitality", "IPTV"],
    image:
      "https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxJVCUyMG5ldHdvcmslMjBpbmZyYXN0cnVjdHVyZSUyMHNlcnZlciUyMHJhY2slMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzgxOTQzMTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Enterprise Telecom System Deployment",
    description:
      "Full Mitel telecom system installation for a corporate campus in Houston. Included VoIP, desk phones, and integration with existing IT infrastructure.",
    tags: ["Telecom", "VoIP", "Enterprise"],
    image:
      "https://images.unsplash.com/photo-1682559736721-c2e77ff4c650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzdHJ1Y3R1cmVkJTIwY2FibGluZyUyMGluc3RhbGxhdGlvbiUyMGRhdGElMjBjZW50ZXJ8ZW58MXx8fHwxNzgxOTQzMTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export const GLOBAL_PRESENCE_FEATURES = [
  {
    iconName: "Globe",
    title: "Service Coverage",
    description:
      "On-site coverage across Dallas-Ft Worth and Houston metro areas, with remote coordination available globally.",
  },
  {
    iconName: "Shield",
    title: "Standards-Based Install",
    description:
      "Every project follows TIA/EIA cabling standards with full documentation, testing, and labeling included.",
  },
  {
    iconName: "HeadphonesIcon",
    title: "Response-Driven Support",
    description:
      "We stay reachable after the install. Same team that installed it is available for questions and updates.",
  },
];

export const WHO_WE_SUPPORT = [
  {
    iconName: "Building2",
    title: "Offices & SMEs",
    description: "Complete network and cabling infrastructure for small and mid-size businesses.",
  },
  {
    iconName: "ShoppingBag",
    title: "Retail & Restaurants",
    description: "Reliable POS connectivity, surveillance, and structured cabling for multi-location retailers.",
  },
  {
    iconName: "Heart",
    title: "Clinics & Healthcare",
    description: "HIPAA-conscious network design with redundancy and secure VLAN segmentation.",
  },
  {
    iconName: "Network",
    title: "Multi-site Businesses",
    description: "Consistent rollouts across locations with centralized documentation and support.",
  },
  {
    iconName: "Warehouse",
    title: "Warehouses",
    description: "Industrial-grade cabling, wireless coverage, and surveillance for large floor areas.",
  },
  {
    iconName: "Hotel",
    title: "Hospitality",
    description: "IP TV systems, guest Wi-Fi infrastructure, and telecom solutions for hotels.",
  },
];

export const PROJECT_PATTERNS = [
  {
    before: "Messy rack, unknown cables, no labels, single switch, no documentation",
    after:
      "Labeled patch panel, organized rack, redundant switches, full cable map, tested and certified",
    title: "Network Cleanup + Rack Standardization",
    outcome: "Team can now troubleshoot in minutes instead of hours",
    color: "#003366",
  },
  {
    before: "Outdated analog cameras, grainy footage, no remote access, local DVR only",
    after:
      "IP cameras, cloud NVR, mobile app access, motion alerts, HD footage retained 30 days",
    title: "CCTV Refresh with Remote Viewing",
    outcome: "Owner reviews footage from phone — no more driving in",
    color: "#0099CC",
  },
  {
    before: "No spare ports, cable runs maxed out, expansion blocked",
    after:
      "New CAT6A horizontal runs, wall plates at every desk, labeled and tested for future growth",
    title: "Structured Cabling for Expansion",
    outcome: "Company doubled headcount without a single cabling bottleneck",
    color: "#FF9900",
  },
];

export const FAQS = [
  {
    q: "How fast can you start?",
    a: "For most projects, we can schedule a site walk within 1-2 business days and begin work within the week depending on scope. Emergency assessments are available for urgent situations.",
  },
  {
    q: "Do you offer after-hours support?",
    a: "Yes. We understand that some work needs to happen outside business hours to avoid disruption. We offer scheduled after-hours and weekend work for installs and maintenance.",
  },
  {
    q: "Do you label and test all cabling?",
    a: "Always. Every run is labeled at both ends, tested with a cable certifier, and included in the documentation package we leave with you. This isn't optional — it's our standard.",
  },
  {
    q: "Can you support what you install?",
    a: "Yes. We design our installs to be supportable by any competent tech. We also offer ongoing managed IT and support contracts so the same team that installed your infrastructure can maintain it.",
  },
  {
    q: "How do quotes work?",
    a: "We start with a free site walk or consultation to understand your scope. Then we provide a detailed, itemized quote with no hidden fees. We'll walk you through every line item before you commit.",
  },
  {
    q: "Can you handle multi-site rollouts?",
    a: "Absolutely. We specialize in consistent, documented rollouts across multiple locations. We create templates so every site gets the same quality install, and we coordinate scheduling to minimize disruption.",
  },
];

export const CORE_SERVICES = [
  {
    iconName: "Monitor",
    title: "Managed IT (MSP)",
    description:
      "Full managed IT support for businesses that want reliable, proactive IT without hiring in-house.",
    features: [
      "Remote monitoring & management",
      "Helpdesk & end-user support",
      "Network management",
      "Security patching & updates",
      "Backup & disaster recovery",
    ],
    color: "#003366",
  },
  {
    iconName: "Cable",
    title: "Structured Cabling",
    description:
      "CAT5e/CAT6/CAT6A installations with full testing, labeling, and documentation on every job.",
    features: [
      "CAT5e / CAT6 / CAT6A runs",
      "Patch panel & rack installation",
      "Cable testing & certification",
      "Full labeling system",
      "As-built documentation",
    ],
    color: "#0099CC",
    featured: true,
  },
  {
    iconName: "Camera",
    title: "CCTV & Low Voltage",
    description:
      "IP camera systems, access control, and low-voltage wiring designed for reliability and remote access.",
    features: [
      "IP camera installation",
      "NVR/DVR configuration",
      "Remote viewing setup",
      "Motion alerts & analytics",
      "Access control integration",
    ],
    color: "#FF9900",
  },
];

export const WHAT_YOU_GET = [
  {
    iconName: "Award",
    title: "Standards-Based Delivery",
    description:
      "Every project meets TIA/EIA cabling standards. We test, certify, and document every run so your infrastructure can be audited, supported, and expanded without surprises.",
    stat: "100%",
    statLabel: "of projects tested & certified",
    color: "#003366",
  },
  {
    iconName: "Lock",
    title: "Security-First Defaults",
    description:
      "Network segmentation, VLAN configuration, and CCTV placement are designed with security as the baseline — not an afterthought. HIPAA-conscious design for healthcare clients.",
    stat: "Zero",
    statLabel: "security shortcuts taken",
    color: "#0099CC",
  },
  {
    iconName: "LifeBuoy",
    title: "Support That Actually Supports",
    description:
      "We don't disappear after installation. Our documentation means any tech can understand the system, and our managed services mean the same team that built it can support it.",
    stat: "Same",
    statLabel: "team from install to support",
    color: "#FF9900",
  },
];

export const FOOTER_SERVICES = [
  "Managed IT (MSP)",
  "Structured Cabling",
  "CCTV & Low Voltage",
  "Telecom Systems",
  "Site Assessments",
];

export const HERO_STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "2", label: "Global Locations" },
];

