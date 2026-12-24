export const profile = {
  name: "Tayyab Cheema",
  role: "IT Support Engineer",
  specialisation: "Desktop Support Engineer L1/L2",
  email: "ali.tayyab.cheema@gmail.com",
  phone: "+40 779 317 268",
  phoneHref: "+40779317268",
  whatsapp: "40779317268",
  location: "Bucharest, Romania",
  availability: "Open to IT support roles in Romania and across Europe",
  linkedin: "https://www.linkedin.com/in/tayyabcheema/",
  github: "https://github.com/tayyabcheema/",
  portfolio: "https://tayyabcheema-portfolio.vercel.app",
  resumeUrl: "/resume/tayyab-cheema-it-support-resume.pdf",
};

export const hero = {
  eyebrow: "IT Support Engineer · Desktop L1/L2",
  title: "Hello, I'm Tayyab Cheema",
  summary:
    "I install, fix and support the tech people rely on every day — computers, printers, POS systems and Cisco networks — and test mobile devices and eSIM features for network operators.",
  stats: [
    { icon: "briefcase", end: 1, suffix: "+", label: "Year Of IT Support" },
    { icon: "certificate", end: 5, suffix: "", label: "Certifications" },
    { icon: "terminal", end: 3, suffix: "+", label: "Years In Tech" },
  ],
};

export const personalInfo = [
  { icon: "user", label: "Name", value: "Tayyab Cheema" },
  { icon: "role", label: "Role", value: "IT Support Engineer" },
  { icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "pin", label: "Location", value: profile.location },
  {
    icon: "education",
    label: "Education",
    value: "MSc candidate, University of Genoa",
  },
];

export const experience = [
  {
    role: "IT Support Engineer",
    company: "Alpha Brains IT (Freelance)",
    location: "Romania",
    period: "Jan 2026 – Oct 2026",
    summary:
      "Onsite and desk-side support for retail, office and enterprise sites — hardware, Windows, printers, POS systems, Cisco networking and deployment projects.",
  },
  {
    role: "Freelance Mobile QA Tester",
    company: "MMA Technical",
    location: "Bucharest, Romania",
    period: "May 2026 – Present",
    current: true,
    summary:
      "Network operator testing on mobile devices: eSIM activation, Real-Time Text, GUI checks, defect reporting and fix verification.",
  },
  {
    role: "Technical Lead",
    company: "Devthon Labs",
    period: "Dec 2025 – Present",
    current: true,
    summary:
      "Led the development team, reviewed code and built backend services, APIs and database layers.",
  },
  {
    role: "Software Engineer",
    company: "REV9 Solutions",
    location: "Jhelum, Pakistan",
    period: "Oct 2024 – Nov 2025",
    summary:
      "Built full-stack applications with Next.js, React, NestJS and MongoDB, including JWT authentication, role-based access control and Stripe payments.",
  },
  {
    role: "Junior Software Engineer",
    company: "Boson Studio",
    period: "Oct 2022 – Jul 2024",
    summary:
      "Delivered client websites and responsive front-ends with third-party API integrations and SEO improvements.",
  },
];

export const education = [
  {
    institution: "Università degli Studi di Genova",
    qualification:
      "MSc, Engineering and Technology for Strategy and Security",
    location: "Genoa, Italy",
    period: "Oct 2026 – Present",
  },
  {
    institution: "University of Gujrat",
    qualification: "BSc, Computer Science",
    location: "Gujrat, Pakistan",
    period: "Nov 2020 – Jul 2024",
  },
];

export const skillGroups = [
  {
    icon: "desktop",
    title: "IT Support & Hardware",
    items: [
      "Desktop support",
      "IT helpdesk",
      "End-user support",
      "Hardware diagnostics",
      "Windows installation & imaging",
      "PC & laptop setup",
      "Printer & POS support",
      "Honda Diagnostic System (HDS)",
    ],
  },
  {
    icon: "network",
    title: "Networking & Infrastructure",
    items: [
      "LAN/WAN",
      "Wi-Fi",
      "DNS & DHCP",
      "Cisco routers, switches & wireless",
      "Structured cabling",
      "Rack equipment",
      "Equipment deployment & relocation",
      "Asset management",
    ],
  },
  {
    icon: "qa",
    title: "QA & Mobile Testing",
    items: [
      "Manual testing",
      "Mobile device testing",
      "Network operator testing",
      "eSIM activation testing",
      "RTT (Real-Time Text)",
      "GUI/UI testing",
      "Test case execution",
      "Defect reporting & fix verification",
    ],
  },
  {
    icon: "code",
    title: "Software & Databases",
    items: [
      "JavaScript & TypeScript",
      "React & Next.js",
      "Node.js & NestJS",
      "REST APIs",
      "JWT & role-based access control",
      "PostgreSQL & MongoDB",
      "Stripe integration",
    ],
  },
  {
    icon: "checklist",
    title: "Ways Of Working",
    items: [
      "Code review",
      "Agile / Scrum",
      "Requirements gathering",
      "Client communication",
      "Team leadership",
      "Technical documentation",
    ],
  },
];

export const services = [
  {
    icon: "monitor",
    title: "Desktop & End-User Support",
    description:
      "Onsite and desk-side help for hardware, Windows, printers, POS terminals and business equipment — diagnosed, fixed and documented.",
  },
  {
    icon: "network",
    title: "Networks & Infrastructure",
    description:
      "Cisco routers, switches and wireless set up and supported, with LAN/WAN, DNS, DHCP and connectivity troubleshooting.",
  },
  {
    icon: "deploy",
    title: "Rollouts & Asset Management",
    description:
      "Store openings, workshop installs, relocations and decommissions — cabling, racks, imaging, asset tracking and clean handover.",
  },
  {
    icon: "qa",
    title: "Mobile QA & Device Testing",
    description:
      "Manual testing for network operators: eSIM activation, RTT, GUI/UI checks, defect reporting and fix verification.",
  },
];

export const fieldWork = [
  {
    title: "Retail Store IT Deployment",
    category: "Deployment",
    location: "Suceava, Romania",
    image: "/work/field-retail-deployment.png",
    imageAlt:
      "IT technician installing a point-of-sale terminal and monitor at a retail checkout counter",
    description:
      "Installed and set up workstations, POS terminals, printers and network equipment for a new retail store, ready for opening.",
  },
  {
    title: "Honda Diagnostic System Deployment",
    category: "Workshop IT",
    location: "Galați, Romania",
    image: "/work/field-hds-deployment.png",
    imageAlt:
      "Technician setting up diagnostic software on a laptop in an automotive service workshop",
    description:
      "Installed and configured the Honda Diagnostic System (HDS) on workshop machines for a site deployment in Galați.",
  },
  {
    title: "Store Closure IT Decommission",
    category: "Infrastructure",
    location: "Pitești, Romania",
    image: "/work/field-decommission.png",
    imageAlt:
      "IT technician removing network equipment from a rack in a closing retail store",
    description:
      "Removed IT infrastructure and equipment from a closing retail store, following client procedures and documenting the removal.",
  },
  {
    title: "eSIM, RTT & Operator Testing",
    category: "Mobile QA",
    location: "Bucharest, Romania",
    image: "/work/field-mobile-qa.png",
    imageAlt:
      "QA tester checking network settings on several smartphones lined up on a test bench",
    description:
      "Tested eSIM activation, Real-Time Text behaviour and network operator features across mobile devices, reporting defects and verifying fixes.",
  },
];

export const certifications = [
  {
    title: "Network Computer Technician (NCT)",
    meta: "Networking & hardware",
  },
  {
    title: "IT Customer Support Basics",
    meta: "Cisco Networking Academy",
  },
  {
    title: "Introduction to Networks",
    meta: "Cisco Networking Academy",
  },
  {
    title: "Introduction to Cyber Security",
    meta: "Cybersecurity fundamentals",
  },
  {
    title: "Meta Certified Front-End Developer",
    meta: "Meta",
  },
];

export const languages = [
  { name: "English", level: "C1" },
  { name: "Romanian", level: "A2" },
  { name: "Italian", level: "A1" },
  { name: "Urdu", level: "Native" },
];

export const devProjects = [
  {
    image: "/work/portfolio.png",
    category: "next js",
    name: "Portfolio",
    description:
      "My own portfolio — a Next.js site that brings together IT support experience, field deployments and development projects.",
    link: profile.portfolio,
    github: "https://github.com/tayyabcheema/portfolio",
  },
  {
    image: "/work/lifeflow.png",
    category: "full stack",
    name: "Lifeflow",
    description:
      "Lifeflow is a blood management system for tracking stock, scheduling donations, and managing appointments efficiently.",
    link: "https://lifeflow-frontend-client.vercel.app/",
    github: "https://github.com/tayyabcheema/Lifeflow-FYP",
  },
  {
    image: "/work/booking.png",
    category: "react js",
    name: "Hotel Reservation",
    description:
      "Hotel reservation website for users to easily search, compare, and book rooms with real-time availability and secure payments.",
    link: "https://impala.travel/",
    github: "https://github.com/tayyabcheema/Hotel-Reservation",
  },
  {
    image: "/work/shopsy.png",
    category: "react js",
    name: "Shopsy",
    description:
      "Shopsy is an online shopping website that lets users browse, compare, and purchase products with a secure checkout.",
    link: "https://www.onlineshopsy.in/",
    github: "/",
  },
  {
    image: "/work/real_estate.png",
    category: "next js",
    name: "Real Estate",
    description:
      "Real Estate website that enables users to search, compare, and inquire about properties, with detailed listings.",
    link: "https://maahomes.in",
    github: "/",
  },
  {
    image: "/work/tactics.png",
    category: "full stack",
    name: "Tactical Button",
    description:
      "Tactical Button is a football strategy tool with session recording, tactical drawings, team formations and premium analysis features.",
    link: "/",
    github: "/",
  },
  {
    image: "/work/zero-app.png",
    category: "full stack",
    name: "Zero App",
    description:
      "Zero App is a real estate analytics platform with real-time dashboards, AI-driven insights and CRM integrations to automate workflows.",
    link: "/",
    github: "/",
  },
  {
    image: "/work/aspiro.png",
    category: "full stack",
    name: "Aspiro",
    description:
      "Aspiro is an AI-based career path platform that suggests courses by analysing a user's CV and questionnaire answers.",
    link: "https://aspiro-frontend.vercel.app/",
    github: "https://github.com/tayyabcheema/Aspiro-Frontend",
  },
  {
    image: "/work/soarfare.png",
    category: "next js",
    name: "SoarFare",
    description:
      "SoarFare is a flight booking platform built with Next.js, Tailwind CSS, shadcn and Framer Motion.",
    link: "https://soarfare-tayyabcheema.vercel.app/",
    github: "https://github.com/tayyabcheema",
  },
];
