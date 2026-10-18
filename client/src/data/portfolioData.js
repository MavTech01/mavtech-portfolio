export const PERSONAL_INFO = {
  name: "Oluwadare Marvellous",
  role: "Web Developer",
  tagline: "Building responsive, modern websites and web applications for businesses.",
  summary:
    "I am a web developer focused on translating business needs into high-performance, aesthetically refined digital experiences. Combining thoughtful visual craft with solid engineering across React, Tailwind CSS, Node.js, and RESTful architectures.",
  availability: "Available for new projects & client collaborations",
  location: "Open to Remote & Global Engagements",
};

export const NAV_LINKS = [
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export const HERO_ROTATING_PHRASES = [
  "High-performance business websites",
  "Interactive React web applications",
  "Responsive and scalable frontend systems",
  "Modern food ordering & business platforms",
  "Tailored digital solutions for schools & real estate",
];

export const FEATURED_PROJECTS = [
  {
    id: "school-portal",
    title: "Apex Horizon Academy & Educational Portal",
    category: "School Websites & Education",
    tagline: "Comprehensive institutional platform with curriculum discovery, admissions flow, and student portal interface.",
    description:
      "Designed and engineered a modern, welcoming web portal for an educational institution. Features clear academic program browsing, interactive grade calculators, parent enquiry workflows, and an intuitive responsive layout optimized for mobile parents and desktop faculty.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "REST APIs", "Node.js"],
    badge: "Institutional Web Platform",
    accentColor: "from-blue-500 to-indigo-600",
    glowColor: "rgba(59, 130, 246, 0.2)",
    features: [
      "Admissions enquiry & application multi-step workflow",
      "Dynamic school calendar & announcement board",
      "Course & faculty directory with structured search",
      "Fully accessible mobile navigation for guardians",
    ],
    mockupType: "browser",
    mockupData: {
      url: "https://apex-horizon-academy.demo",
      title: "Apex Horizon Academy — Excellence in Learning",
      stat1: "100% Mobile Ready",
      stat2: "< 1.2s Load Speed",
      headline: "Nurturing Tomorrow's Innovators & Thinkers",
      subline: "Explore admissions, academic departments, and community life.",
      previewSnippet: `<section className="hero-banner">
  <h1>Apex Horizon Academy</h1>
  <AdmissionsForm step={activeStep} />
  <AcademicCalendar events={eventsList} />
</section>`,
    },
    status: "Project Showcase Prototype",
  },
  {
    id: "food-ordering",
    title: "Artisan Bakes & Fresh Order System",
    category: "Food Manufacturing & Ordering",
    tagline: "Commercial bakery & food production interface with custom batch ordering and dietary filtering.",
    description:
      "A tailored e-commerce and wholesale order management frontend for a specialty food producer. Empowers retail customers and corporate accounts to customize bakery items, select dietary preferences (gluten-free, vegan), schedule delivery time slots, and review real-time order summaries.",
    technologies: ["React", "Tailwind CSS", "Node.js", "REST APIs", "MongoDB"],
    badge: "Food & Commerce Interface",
    accentColor: "from-amber-500 to-orange-600",
    glowColor: "rgba(245, 158, 11, 0.2)",
    features: [
      "Interactive cart & catering order customization",
      "Dietary allergen filters & ingredient breakdown tags",
      "Order status tracker mockup with time-slot selector",
      "Clean order validation with live pricing recalculation",
    ],
    mockupType: "ecommerce",
    mockupData: {
      url: "https://artisan-bakes-kitchen.demo",
      title: "Artisan Kitchen — Fresh Daily Batches",
      stat1: "Live Cart State",
      stat2: "REST Connected",
      headline: "Artisanal Bakes Delivered Fresh Daily",
      subline: "Wholesale & retail orders crafted with premium organic grains.",
      previewSnippet: `const { cart, calculateSubtotal } = useOrderCart();
return (
  <MenuGrid items={bakeryCatalog}>
    <DietaryFilter onSelect={setFilter} />
    <TimeSlotPicker onBook={scheduleDelivery} />
  </MenuGrid>
);`,
    },
    status: "Client Project Architecture",
  },
  {
    id: "construction-development",
    title: "Apex Buildworks & Civil Engineering",
    category: "Construction & Property Development",
    tagline: "Authoritative, heavy-duty corporate showcase highlighting commercial build capabilities, project timelines, and equipment.",
    description:
      "Built for a commercial construction contractor to demonstrate structural capability, safety certifications, and a portfolio of completed builds. Employs strong typographic hierarchy, high-contrast imagery containers, project stage trackers, and direct request-for-tender (RFP) enquiry modules.",
    technologies: ["HTML5", "CSS3", "Tailwind CSS", "React", "REST APIs"],
    badge: "Engineering & Infrastructure",
    accentColor: "from-emerald-500 to-teal-600",
    glowColor: "rgba(16, 185, 129, 0.2)",
    features: [
      "Interactive completed projects gallery with filterable sectors",
      "Safety standards & compliance certification showcase",
      "RFP estimate request form with project scope selectors",
      "Before-and-after construction phase visual comparators",
    ],
    mockupType: "corporate",
    mockupData: {
      url: "https://apex-buildworks.demo",
      title: "Apex Buildworks — Commercial & Civil Infrastructure",
      stat1: "Rigorous Safety Standards",
      stat2: "Multi-sector Ready",
      headline: "Constructing Enduring Foundations for Industry",
      subline: "Overcoming civil engineering challenges with precision & accountability.",
      previewSnippet: `export default function ProjectShowcase({ projects }) {
  return (
    <PhaseViewer activeMilestone={currentPhase}>
      <ComplianceBadges isoCertified={true} />
      <TenderRequestCTA />
    </PhaseViewer>
  );
}`,
    },
    status: "Commercial Showcase",
  },
  {
    id: "real-estate-platform",
    title: "Solstice Living & Prime Realty",
    category: "Real Estate & Property Listings",
    tagline: "High-end residential property discovery portal featuring interactive floorplans, neighborhood metrics, and viewing bookings.",
    description:
      "A premium real estate platform focused on architectural estates, urban apartments, and land acquisitions. Incorporates interactive filter bars by price, property type, and bedrooms, virtual tour viewer placeholders, and frictionless private tour booking modal dialogs.",
    technologies: ["React", "Tailwind CSS", "REST APIs", "Node.js", "MongoDB"],
    badge: "Luxury Real Estate",
    accentColor: "from-violet-500 to-purple-600",
    glowColor: "rgba(139, 92, 246, 0.2)",
    features: [
      "Multi-parameter property search (location, price, acreage, type)",
      "Image carousel with property specs & floorplan toggles",
      "Schedule private inspection / viewing scheduler interface",
      "Agent consultation enquiry card with real-time field validation",
    ],
    mockupType: "realestate",
    mockupData: {
      url: "https://solstice-realty-group.demo",
      title: "Solstice Prime Realty — Curated Spaces",
      stat1: "Property Filter Engine",
      stat2: "MongoDB Schema Ready",
      headline: "Architecturally Distinct Spaces for Modern Living",
      subline: "Browse verified residential estates, penthouse lofts, and land opportunities.",
      previewSnippet: `const { properties, applyFilters } = usePropertyCatalog({
  type: 'Residential',
  bedrooms: [2, 3, 4],
  sort: 'price-desc'
});
return <EstateGrid listings={properties} onTour={openModal} />;`,
    },
    status: "Full-Stack Prototype",
  },
];

export const SERVICES = [
  {
    id: "business-websites",
    number: "01",
    title: "Business Website Development",
    subtitle: "Turn visitors into clients with an authoritative digital footprint.",
    description:
      "Crafting bespoke, performance-oriented websites tailored to company branding. From schools to construction firms, I design digital presences that look professional, load instantly, and communicate brand credibility.",
    deliverables: ["Custom UI Architecture", "Content-first layout", "SEO & OpenGraph metadata", "CMS/Static hybrid setups"],
    icon: "Globe",
    accent: "from-blue-500/20 to-indigo-500/10",
    borderColor: "border-blue-500/30",
  },
  {
    id: "responsive-design",
    number: "02",
    title: "Responsive Design & Frontend Implementation",
    subtitle: "Flawless aesthetics across smartphones, tablets, and high-DPI displays.",
    description:
      "Implementing pixel-perfect, accessible layouts utilizing Tailwind CSS and modern CSS methodologies. Every component is rigorously tested to ensure typography scales comfortably and touch targets feel natural on mobile devices.",
    deliverables: ["Mobile-first fluid layouts", "Accessible WCAG contrasts", "Cross-browser consistency", "Zero layout shifts (CLS)"],
    icon: "Smartphone",
    accent: "from-emerald-500/20 to-teal-500/10",
    borderColor: "border-emerald-500/30",
  },
  {
    id: "ordering-interfaces",
    number: "03",
    title: "E-Commerce & Ordering Interfaces",
    subtitle: "Intuitive product catalogs, dynamic carts, and custom checkout flows.",
    description:
      "Developing seamless ordering interfaces for food producers, bakeries, and retailers. Built with reactive state management, clear order previews, dietary filters, and frictionless form completion.",
    deliverables: ["Interactive order summaries", "Dietary & spec filters", "Form validation & cart state", "Preparation for payment APIs"],
    icon: "ShoppingBag",
    accent: "from-amber-500/20 to-orange-500/10",
    borderColor: "border-amber-500/30",
  },
  {
    id: "react-applications",
    number: "04",
    title: "Interactive React Web Applications",
    subtitle: "Dynamic dashboards, portals, and data-driven client interfaces.",
    description:
      "Building clean, modular React web applications with maintainable component architectures. Connecting frontend interfaces to RESTful APIs and MongoDB databases for real-time interactivity.",
    deliverables: ["Modular React component architecture", "State management & custom hooks", "REST API integration", "MongoDB schema data handling"],
    icon: "Code",
    accent: "from-purple-500/20 to-violet-500/10",
    borderColor: "border-purple-500/30",
  },
  {
    id: "maintenance-improvements",
    number: "05",
    title: "Website Improvements & Maintenance",
    subtitle: "Modernize legacy pages, optimize loading speed, and add new capabilities.",
    description:
      "Upgrading existing websites with refreshed visual styles, improved mobile responsiveness, clean refactoring, and SEO enhancements that preserve business continuity while elevating user experience.",
    deliverables: ["Performance audits & fixes", "UI modernization & restyling", "Code cleanup & refactoring", "New feature integrations"],
    icon: "Wrench",
    accent: "from-cyan-500/20 to-blue-500/10",
    borderColor: "border-cyan-500/30",
  },
];

export const TECHNICAL_SKILLS = [
  {
    category: "Frontend Development",
    description: "Semantic, accessible markup and component-driven applications.",
    items: [
      { name: "React", role: "Component architecture, hooks, state lifecycle, and dynamic routing interfaces." },
      { name: "HTML5", role: "Semantic document structure, accessibility (a11y), forms, and SEO foundation." },
    ],
  },
  {
    category: "Styling & UI Systems",
    description: "Fluid design tokens, responsive typography, and modern utility-first CSS.",
    items: [
      { name: "Tailwind CSS", role: "Rapid, consistent utility design systems, responsive variants, and dark theme states." },
      { name: "CSS3", role: "Custom animations, Flexbox, CSS Grid layouts, transitions, and responsive media queries." },
    ],
  },
  {
    category: "Backend & Data Integration",
    description: "Server-side logic, data persistence, and application communication.",
    items: [
      { name: "Node.js", role: "Server-side runtime, modular backend logic, and asynchronous script execution." },
      { name: "REST APIs", role: "Endpoint design, HTTP request handling, JSON payload exchange, and frontend integration." },
      { name: "MongoDB", role: "NoSQL document collections, data modeling, queries, and persistent storage." },
    ],
  },
];

export const DEVELOPMENT_PROCESS = [
  {
    step: "01",
    title: "Understanding Goals & Scope",
    phase: "Discovery & Alignment",
    summary:
      "I begin by listening carefully to your business objectives, target audience, brand requirements, and necessary functional features to establish a clear project scope.",
    activities: ["Audience & competitor review", "Core requirements definition", "Content inventory & structure"],
  },
  {
    step: "02",
    title: "Planning Experience & Architecture",
    phase: "Information Design",
    summary:
      "Structuring the user journey, wireframing key page sections, choosing appropriate component hierarchies, and outlining data flow before writing code.",
    activities: ["Information architecture & sitemap", "Component hierarchy layout", "User interaction pathways"],
  },
  {
    step: "03",
    title: "Designing & Developing the Frontend",
    phase: "Implementation & Craft",
    summary:
      "Translating the plan into clean React components styled with Tailwind CSS, establishing responsive typography, fluid layouts, and intentional micro-interactions.",
    activities: ["Component-based development", "Responsive styling across screen sizes", "State management & interactivity"],
  },
  {
    step: "04",
    title: "Testing Responsiveness & Functionality",
    phase: "Quality Assurance",
    summary:
      "Rigorous verification across desktop monitors, tablets, and mobile devices. Checking form validation, cross-browser compatibility, and fast loading times.",
    activities: ["Mobile & tablet viewport testing", "Form validation & edge cases", "Performance & accessibility check"],
  },
  {
    step: "05",
    title: "Preparing for Launch & Deployment",
    phase: "Delivery & Handoff",
    summary:
      "Bundling optimized assets, configuring environment variables, verifying metadata, and preparing the codebase for hosting and future backend integration.",
    activities: ["Production build optimization", "SEO & meta tag readiness", "Clean codebase handoff documentation"],
  },
];

export const PROJECT_TYPES = [
  "School Website / Academic Portal",
  "Food Manufacturing / Ordering System",
  "Construction / Engineering Website",
  "Real Estate / Property Platform",
  "Business & Corporate Website",
  "Custom React Web Application",
  "Website Refresh / Redesign",
  "Other Project",
];

export const BUDGET_RANGES = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "To be discussed",
];
