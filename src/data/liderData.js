import washlabImage from "../assets/images/washlab-bg.png";
import styleoImage from "../assets/images/styleo-bg.png";
import taliImage from "../assets/images/tali-bg.png";
import gridImage from "../assets/images/grid-bg.png";
import portaImage from "../assets/images/porta-bg.png";

import taliDashboard from "../assets/images/tali-dash.png";
import gridDashboard from "../assets/images/grid-dashboard.png";
import portaDashboard from "../assets/images/porta-dashboard.png";

import productShowcase1 from "../assets/images/product-showcase-1.png";
import productShowcase2 from "../assets/images/product-showcase-2.png";
import productShowcase3 from "../assets/images/product-showcase-3.png";

import teamPhoto from "../assets/images/team/team-1.jpg";

import unicreditLogo from "../assets/logos/clients/client-logo-1.png";
import gcbLogo from "../assets/logos/clients/client-logo-2.png";
import umbLogo from "../assets/logos/clients/client-logo-3.png";
import enterpriseLogo from "../assets/logos/clients/client-logo-5.png";
import transitionsLogo from "../assets/logos/clients/client-logo-6.png";
import visualSoftwareLogo from "../assets/logos/clients/client-logo-7.png";
import endsightLogo from "../assets/logos/clients/client-logo-8.png";

export const CLIENT_LOGOS = [
  { name: "GCB Bank", logo: gcbLogo },
  { name: "Universal Merchant Bank", logo: umbLogo },
  { name: "UniCredit", logo: unicreditLogo },
  { name: "Enterprise Life", logo: enterpriseLogo },
  { name: "Transitions", logo: transitionsLogo },
  { name: "Visual Software", logo: visualSoftwareLogo },
  { name: "Endsight Consulting", logo: endsightLogo },
];

export const PROVEN_SYSTEMS = [
  {
    id: "washlab",
    name: "Washlab",
    category: "University Laundry App",
    description:
      "A laundry application designed for university students, making it easier to access and manage laundry services on campus.",
    url: "https://washlab.app/",
    image: washlabImage,
    video: "/videos/washlab-video.mp4",
    accent: "#1092bf",
    status: "Live Product",
  },
  {
    id: "styleo",
    name: "Styleo",
    category: "Beauty Platform",
    description:
      "A beauty application designed for stylists and customers to connect around beauty and personal care services.",
    url: "https://styleoapp.com/",
    image: styleoImage,
    accent: "#ec4899",
    status: "Live Product",
  },
  {
    id: "tali",
    name: "Tali",
    category: "Management System",
    description:
      "A management application designed to help organizations manage workflows, operations, and everyday business processes.",
    url: null,
    image: taliImage,
    dashboard: taliDashboard,
    accent: "#38bdf8",
    status: "Dashboard Preview",
  },
  {
    id: "grid",
    name: "Grid",
    category: "Screen Management",
    description:
      "A centralized screen management platform built on top of a Node server and dashboard, allowing multiple screens and applications to be controlled from one place.",
    url: null,
    image: gridImage,
    dashboard: gridDashboard,
    accent: "#6366f1",
    status: "Dashboard Preview",
  },
  {
    id: "porta",
    name: "Porta",
    category: "Digital Check-In",
    description:
      "A digital check-in system designed to manage guest and visitor arrivals and departures through a simple check-in and check-out workflow.",
    url: null,
    image: portaImage,
    dashboard: portaDashboard,
    accent: "#2dd4bf",
    status: "Dashboard Preview",
  },
];

export const ENTERPRISE_SERVICES = [
  {
    id: "enterprise",
    category: "Architecture",
    title: "Custom Enterprise Software",
    description:
      "Tailored ERP, mission-critical internal workflow automation engines, and distributed microservice architectures engineered for absolute fault tolerance and compliance.",
    points: [
      "Automated ledger & operational pipelines",
      "Distributed actor patterns & event logs",
      "Role-aware reporting and BI integration",
    ],
    accent: "#1092bf",
  },
  {
    id: "web",
    category: "Full-Stack Web",
    title: "Web & E-Commerce Platforms",
    description:
      "High-throughput consumer applications, multi-tenant digital commerce systems, headless architecture, and hyper-optimized customer self-service portals.",
    points: [
      "Sub-100ms dynamic page rendering",
      "Multi-currency & localized checkout",
      "Headless CMS architecture",
    ],
    accent: "#38bdf8",
  },
  {
    id: "security",
    category: "Security Systems",
    title: "Infrastructure & Security",
    description:
      "Integrated physical security solutions designed to protect offices, facilities, assets, and personnel through intelligent surveillance and controlled access systems.",
    points: [
      "CCTV surveillance & remote monitoring",
      "Biometric and smart access control",
      "Security system installation & maintenance",
    ],
    accent: "#2dd4bf",
  },
  {
    id: "automation",
    category: "Automation",
    title: "Business Process Automation",
    description:
      "We streamline repetitive and complex business operations by connecting systems, automating workflows, and reducing manual processes across your organization.",
    points: [
      "Workflow and approval automation",
      "System integrations & data synchronization",
      "Automated reporting and notifications",
    ],
    accent: "#818cf8",
  },
  {
    id: "advisory",
    category: "Advisory",
    title: "Technology Consulting & Strategy",
    description:
      "High-level advisory for executive engineering leadership: comprehensive code audits, legacy decomposition roadmaps, cloud cost optimization, and governance.",
    points: [
      "Full architecture & security review",
      "Legacy monolith to microservice migration",
      "FinOps cloud billing reduction strategies",
    ],
    accent: "#f59e0b",
  },
  {
    id: "networking",
    category: "Connectivity",
    title: "Networking & Infrastructure",
    description:
      "Enterprise-grade network setups, SD-WAN interconnectivity, encrypted links, zero-trust secure access service edge, and fail-safe disaster recovery topologies.",
    points: [
      "Zero-Trust Network Access",
      "Low-latency edge caching setups",
      "Hot-standby site replication",
    ],
    accent: "#06b6d4",
  },
];

export const DIGITAL_SOLUTIONS = [
  {
    id: "uiux",
    title: "UI/UX Design",
    description:
      "Human-centered design that turns ideas into intuitive and beautiful experiences.",
    image: productShowcase1,
  },
  {
    id: "webapp",
    title: "Web App Development",
    description:
      "Scalable, secure, and high-performance web applications tailored to your business needs.",
    image: productShowcase2,
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description:
      "Powerful mobile experiences for iOS and Android that keep your users engaged.",
    image: productShowcase3,
  },
  {
    id: "consultancy",
    title: "IT Consultancy",
    description:
      "Strategic guidance to help you make the right technology decisions and accelerate growth.",
    image: productShowcase1,
  },
];

export const PROCESS_STORY = [
  {
    id: "discover",
    title: "We Find the Story Worth Telling",
    subtitle: "Consultations & Discovery",
    description:
      "We listen first. Then we map the terrain, wireframing user journeys, validating enterprise feasibility, and capturing the core operational reality.",
    footer: "Requirements mapped · User journeys · Scope defined",
  },
  {
    id: "sculpt",
    title: "We Sculpt the World in Three Dimensions",
    subtitle: "Development & Engineering",
    description:
      "Architectures take shape. Clean full-stack systems are developed with continuous testing, CI/CD pipelines, and dedicated engineering leadership.",
    footer: "CI/CD pipeline · QA tests · Feature validation",
  },
  {
    id: "tune",
    title: "We Tune It Until It Runs True",
    subtitle: "Implementation & Maintenance",
    description:
      "Every detail is checked before release. Performance, responsiveness, reliability, monitoring, and deployment are refined for production.",
    footer: "Deployment · Monitoring · Production ready",
  },
];

export const DEV_STEPS = [
  {
    title: "Consultations",
    description:
      "Together with your team, we identify your data needs and create a concept of the integration.",
  },
  {
    title: "Development",
    description:
      "Development of the solution with rigorous updates through a dedicated Project Manager.",
  },
  {
    title: "Implementation",
    description:
      "Implementation of the solution and providing extended ongoing support and training.",
  },
  {
    title: "Maintenance",
    description:
      "Supporting you and your team in tool maintenance, fixes, and adding new functionalities.",
  },
];

export const APPROACHES = [
  {
    title: "Easy to build upon",
    description:
      "With a solid infrastructure in place, it is easy to add new features and functionalities as your business evolves.",
  },
  {
    title: "Utilizing your know-how",
    description:
      "Your custom software solution is designed to incorporate your unique know-how and operational processes.",
  },
  {
    title: "Built by software experts",
    description:
      "Benefit from working with an engineering team including a dedicated project manager for smooth delivery.",
  },
];

export const ABOUT_CAPABILITIES = [
  {
    title: "Purpose-Driven Solutions",
    description:
      "Aligning technology with your core business objectives to unlock exponential value and operational clarity.",
  },
  {
    title: "Tailored Technology",
    description:
      "Custom-built architectures designed strictly for your specific operational scale, security requirements, and regulatory needs.",
  },
  {
    title: "Scalable & Future-Ready",
    description:
      "Resilient cloud-native systems that grow seamlessly alongside your enterprise roadmap without breaking down.",
  },
  {
    title: "End-to-End Expertise",
    description:
      "From initial product discovery through development, infrastructure deployment, and continuous ongoing maintenance.",
  },
  {
    title: "Strong Partnership Approach",
    description:
      "We embed deeply as an extension of your internal team, guaranteeing radical transparency and shared accountability.",
  },
  {
    title: "Mission-Critical Velocity",
    description:
      "Rigorous agile delivery loops delivering verifiable business value, automated tests, and uninterrupted delivery.",
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: "Understand Before We Build",
    description:
      "We begin by understanding the business problem, the people affected by it, and the operational realities the solution needs to support.",
  },
  {
    title: "Engineer for Reliability",
    description:
      "We build systems with maintainability, security, performance, and resilience considered from the beginning rather than added later.",
  },
  {
    title: "Design for Growth",
    description:
      "Our software is structured to evolve with changing requirements, increasing users, new integrations, and expanding business operations.",
  },
  {
    title: "Stay Accountable",
    description:
      "We work collaboratively, communicate clearly, and remain accountable from the first conversation through delivery and continued support.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Lider Technologies modernized our logistics dispatch architecture from the ground up. Their team spent time in our cold storage plants to understand our exact network latency challenges before drafting a single line of code.",
    initials: "NO",
    name: "Nana Osei",
    role: "Managing Director, Washlab",
  },
  {
    quote:
      "Data integrity and speed in laboratory diagnostic services are non-negotiable. Lider built us an electronic record sync platform that has maintained 99.99% uptime through power cuts and regional network fluctuations.",
    initials: "LM",
    name: "Dr. Linda Mensah",
    role: "Head of Diagnostics, Porta",
  },
  {
    quote:
      "Their grasp of real-time financial reconciliation switches and strict ISO formatting is exceptional. Working with Lider feels like having an elite, dedicated software engineering unit inside our own headquarters.",
    initials: "ED",
    name: "Elorm Doe",
    role: "Operations Director, Trainerzy",
  },
];

export const TEAM = [
  {
    name: "Kwame Mensah",
    role: "Chief Executive Officer",
    image: teamPhoto,
    description:
      "Former Lead Architect at global telecommunications firms. Over 15 years guiding Pan-African digital payment infrastructures.",
  },
  {
    name: "Dr. Araba Quaye",
    role: "Chief Technology Officer",
    image: teamPhoto,
    description:
      "PhD in Distributed Computing. Directs research into fault-tolerant distributed algorithms, micro-frontends, and cloud optimization.",
  },
  {
    name: "Kofi Boateng",
    role: "VP of Product & UX",
    image: teamPhoto,
    description:
      "10+ years crafting complex financial dashboards and ergonomic developer interfaces. Advocate for simple, robust design.",
  },
  {
    name: "Eunice Adjei",
    role: "Head of Cloud Infrastructure",
    image: teamPhoto,
    description:
      "Certified Kubernetes Architect and multi-cloud security specialist. Oversees automated deployment, ISO audits, and regional edge meshes.",
  },
];

export const METRICS = [
  { value: "10+", label: "Projects Delivered" },
  { value: "10+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "99.9%", label: "SLA Uptime Guarantee" },
];

export const CONTACT_STATS = [
  { value: "99.9%", label: "SLA Guarantee" },
  { value: "2 hrs", label: "Median First Response" },
  { value: "20+", label: "Senior Engineers" },
];

export const CONTACT_INFO = {
  address: "UQ122 University Farm Road Adjiringanor School Junction",
  phone: "+233 55 288 7039",
  emails: ["hello@liderlabs.com", "info@liderlabs.com"],
  hours: "Mon – Fri: 8:30 AM – 5:30 PM GMT",
  responseTime: "Average response time < 4 hours",
  nda: "Strict enterprise NDA guaranteed",
  mapsPageUrl: "https://maps.app.goo.gl/cBDwh58qmGsgFzWQ8",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.233652621955!2d-0.1298765265014246!3d5.679328432400307!2m3!1f0!2f0!3f0!3m2!1i1024!1i768!4f13.1!3m3!1m2!1s0xfdf83796d6ce381%3A0xa77fb8cc81425319!2sLider%20Technologies%20Ltd!5e0!3m2!1sen!2sgh!4v1789737946513!5m2!1sen!2sgh",
};

export const FAQS = [
  {
    question:
      "What is the typical kickoff timeline once an agreement is executed?",
    answer:
      "Discovery workshops and technical architecture mapping begin within 3 to 5 business days of execution, followed by sprint planning and dedicated engineering allocation.",
  },
  {
    question: "Do you offer 24/7 support?",
    answer:
      "Yes. Mission-critical enterprise engagements include 24/7 incident monitoring, hot-standby failover coverage, and strict SLA response commitments.",
  },
  {
    question:
      "Can we schedule an on-site consultation at our company offices?",
    answer:
      "Yes. Our engineers regularly conduct on-site operational discovery across Accra and beyond, or host sessions at Lider Labs Center.",
  },
];