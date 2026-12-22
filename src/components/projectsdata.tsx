import mechanic1 from "../assets/projects/mechanic1.webp";
import mechanic2 from "../assets/projects/mechanic2.webp";
import saloon1 from "../assets/projects/saloon1.webp";
import salon from "../assets/projects/salon.mp4";
import wellness from "../assets/projects/wellness.webp";
import wellness2 from "../assets/projects/wellness2.webp";
import wellnessApp from "../assets/projects/wellness_app.webp";
import eliva from "../assets/projects/eliva.webp";
import subterraneus from "../assets/projects/subterraneus.webp";
import subApp from "../assets/projects/sub_app.webp";
import leanbloom from "../assets/projects/leanbloom.webp";
import speech from "../assets/projects/speech.webp";

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectHighlight = {
  title: string;
  text: string;
};

export type ProjectImage = {
  src: string;
  label?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  tech: string[];
  platforms: string[];
  highlights: ProjectHighlight[];
  images: ProjectImage[];
  liveUrl?: string;
  /** Colour field taken from the product's own branding, and the text colour that reads on it */
  theme: { bg: string; text: "white" | "ink" };
};

export function isProjectVideo(src: string) {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(src);
}

export function getProjectCover(images: ProjectImage[]) {
  return images.find((img) => !isProjectVideo(img.src)) ?? images[0];
}

export const projects: Project[] = [
  {
    slug: "eliva",
    theme: { bg: "#5A3A85", text: "white" },
    title: "Eliva",
    tagline: "A full healthcare platform for patients, doctors, and admins.",
    category: "Healthcare · Web Platform",
    summary:
      "Eliva is a medical platform with dedicated patient, doctor, and admin dashboards — covering appointments, subscriptions, telehealth, payments, clinical tools, and therapy workflows in one system.",
    problem:
      "Clinics and digital health products often run on fragmented tools: one system for booking, another for payments, another for chat, and spreadsheets for everything else. Patients struggle to find the right doctor, manage plans, or follow care between visits. Doctors lack a clear schedule and patient context. Admins cannot see subscriptions, reviews, or therapy operations in one place.",
    solution:
      "We built Eliva as a unified medical website with three role-based experiences. Patients discover doctors, book care, subscribe to plans, chat or video call, leave reviews, and track symptoms. Doctors manage appointments and consultations. Admins oversee users, plans, payments, group therapy, and transcripts — so care delivery and operations stay connected.",
    features: [
      {
        title: "Role-based dashboards",
        description:
          "Separate patient, doctor, and admin experiences with the right tools and permissions for each role.",
      },
      {
        title: "Appointment booking",
        description:
          "Patients book consultations against doctor availability with a clear, guided scheduling flow.",
      },
      {
        title: "Plans & subscriptions",
        description:
          "Membership and care plans with subscription management so recurring access stays simple for patients and admins.",
      },
      {
        title: "Chat & video calls",
        description:
          "In-platform messaging and video consultations so care can continue beyond the clinic visit.",
      },
      {
        title: "PayPal & Stripe payments",
        description:
          "Secure checkout for appointments and subscriptions through PayPal and Stripe.",
      },
      {
        title: "Find doctors",
        description:
          "Doctor discovery with profiles and filters so patients can match with the right specialist.",
      },
      {
        title: "Reviews & ratings",
        description:
          "Patient feedback that builds trust and helps others choose care with confidence.",
      },
      {
        title: "Headache diary",
        description:
          "A structured symptom diary so patients can log headaches and share patterns with their care team.",
      },
      {
        title: "Group therapy",
        description:
          "Group therapy workflows that support shared sessions and coordinated care.",
      },
      {
        title: "Session transcripts",
        description:
          "Transcript support for therapy sessions to improve follow-up, documentation, and continuity of care.",
      },
    ],
    tech: ["React", "Node.js", "Stripe", "PayPal", "WebRTC", "Real-time Chat"],
    platforms: ["Web · Patient", "Web · Doctor", "Web · Admin"],
    highlights: [
      { title: "3 roles", text: "Patient, doctor & admin" },
      { title: "Telehealth", text: "Chat + video built in" },
      { title: "Payments", text: "Stripe & PayPal ready" },
    ],
    liveUrl: "https://elivahealt.it",
    images: [
      { src: eliva, label: "Overview" },
      { src: "/patient.webp", label: "Patient dashboard" },
      { src: "/doctor.webp", label: "Doctor dashboard" },
      { src: "/admin.webp", label: "Admin dashboard" },
    ],
  },

  {
    slug: "subterraneus",
    theme: { bg: "#D6DB2E", text: "ink" },
    title: "Subterraneus",
    tagline: "Field-service operations for web, Android, and iOS.",
    category: "Field Service · Web + Mobile",
    summary:
      "Subterraneus is a field-service platform with an admin web dashboard and technician apps for Android and iOS — from Excel work-order import to live technician tracking, job codes, and reporting.",
    problem:
      "Field teams often juggle Excel sheets, phone calls, and disconnected apps to assign work, know where technicians are, and close jobs. Importing work orders is manual and error-prone. Admins lack live visibility. Technicians need a simple mobile flow to complete jobs and log codes — not a desktop-only system that falls apart in the field.",
    solution:
      "We designed Subterraneus as an end-to-end operations stack: admins import work orders from Excel, assign technicians, manage the dashboard, export reports, and track live locations. Technicians use Android and iOS apps to see assignments, complete work orders, add job codes, and keep their day organized — so office and field stay in sync.",
    features: [
      {
        title: "Excel work-order import",
        description:
          "Admins import work orders from Excel sheets and bring bulk jobs into the system without retyping.",
      },
      {
        title: "Technician assignment",
        description:
          "Assign the right technician to each work order with clear ownership and status tracking.",
      },
      {
        title: "Operations dashboard",
        description:
          "A central admin dashboard to monitor work, capacity, and progress across the field team.",
      },
      {
        title: "End-to-end tracking",
        description:
          "Track work orders from import and assignment through completion so nothing falls through the cracks.",
      },
      {
        title: "Reports & Excel export",
        description:
          "Generate operational reports and export data back to Excel for finance, clients, or internal review.",
      },
      {
        title: "Technician mobile apps",
        description:
          "Native Android and iOS apps built for technicians to manage their day in the field.",
      },
      {
        title: "Complete work orders",
        description:
          "Technicians close jobs in-app with a clear completion flow designed for real-world use.",
      },
      {
        title: "Job codes",
        description:
          "Add job codes while completing work so billing and reporting stay accurate.",
      },
      {
        title: "Technician dashboard",
        description:
          "A personal dashboard for technicians to see assigned work, status, and what needs attention next.",
      },
      {
        title: "Live location tracking",
        description:
          "Admins can track technician locations in real time for safer dispatch and better field visibility.",
      },
    ],
    tech: ["React", "React Native", "Node.js", "Maps / GPS", "Excel Import/Export"],
    platforms: ["Web · Admin", "Android", "iOS"],
    highlights: [
      { title: "Import", text: "Excel work orders" },
      { title: "Field apps", text: "Android & iOS" },
      { title: "Live GPS", text: "Technician tracking" },
    ],
    images: [
      { src: subterraneus, label: "Overview" },
      { src: subApp, label: "Mobile app" },
    ],
  },

  {
    slug: "leanbloom",
    theme: { bg: "#1C5150", text: "white" },
    title: "LeanBloom",
    tagline: "A polished medicine e-commerce experience — landing to product catalog.",
    category: "Healthcare · E-commerce Web",
    summary:
      "LeanBloom is a medical / medicine-selling website we fully designed — a complete landing page and a clear product listing experience so customers can browse and shop medicines with confidence.",
    problem:
      "Medicine retailers often launch with generic storefronts that feel unclear and untrustworthy. Shoppers struggle to find products quickly, understand categories, or feel confident buying health products online. Without a strong landing page and organized catalog, conversion and brand trust both suffer.",
    solution:
      "We designed LeanBloom end-to-end as a clean medical e-commerce site: a complete landing page that communicates care and credibility, plus a structured product listing so every medicine is easy to discover, compare, and purchase.",
    features: [
      {
        title: "Complete landing page",
        description:
          "A full marketing homepage designed to build trust, explain the brand, and guide shoppers into the catalog.",
      },
      {
        title: "Product catalog",
        description:
          "All products are listed in a clear, browseable layout so customers can find medicines without friction.",
      },
      {
        title: "Medical e-commerce UX",
        description:
          "Visual hierarchy and product presentation tailored for health shopping — calm, credible, and easy to scan.",
      },
      {
        title: "Category-ready structure",
        description:
          "A product listing designed to scale with categories, filters, and growing inventory.",
      },
      {
        title: "Conversion-focused design",
        description:
          "Clear CTAs and product pathways from landing page into purchase intent.",
      },
      {
        title: "Brand-led visual system",
        description:
          "A cohesive design language that makes LeanBloom feel like a premium healthcare storefront.",
      },
    ],
    tech: ["UI/UX Design", "Web Design", "E-commerce UX", "Responsive Layout"],
    platforms: ["Web · Desktop", "Web · Mobile"],
    highlights: [
      { title: "Landing", text: "Full homepage design" },
      { title: "Catalog", text: "All products listed" },
      { title: "Health UX", text: "Trust-first shopping" },
    ],
    images: [{ src: leanbloom, label: "Landing & catalog" }],
  },

  {
    slug: "mz-therapeutic-consultants",
    theme: { bg: "#4247C9", text: "white" },
    title: "MZ Therapeutic Consultants",
    tagline: "Therapy app for kids — book sessions, goals, rewards, and mini games.",
    category: "Healthcare · Therapy App",
    summary:
      "MZ Therapeutic Consultants is an app for therapists and families: patients book appointments, add child profiles, therapists assign goals, and children complete activities to earn rewards — with mini games that keep progress engaging.",
    problem:
      "Pediatric therapy often lives across calendars, worksheets, and parent chats. Families struggle to book sessions and track what kids should practice at home. Therapists need a clear way to assign goals per child — and children need motivation beyond another checklist.",
    solution:
      "We built MZ Therapeutic Consultants as a therapy companion: parents book appointments and manage child profiles, therapists assign goals, and kids complete them for rewards while mini games make practice feel fun — so clinical progress stays visible for every role.",
    features: [
      {
        title: "Appointment booking",
        description:
          "Patients and families book sessions with therapists through a simple scheduling flow.",
      },
      {
        title: "Child profiles",
        description:
          "Add and manage child profiles so care, goals, and progress stay organized per child.",
      },
      {
        title: "Therapist goal assignment",
        description:
          "Therapists assign goals tailored to each child so home practice matches the treatment plan.",
      },
      {
        title: "Goal completion",
        description:
          "Children complete assigned goals with clear progress tracking for therapists and parents.",
      },
      {
        title: "Rewards system",
        description:
          "Kids earn rewards for completing goals — reinforcing consistency with positive motivation.",
      },
      {
        title: "Mini games",
        description:
          "Engaging mini games make therapy practice playful while supporting skill-building.",
      },
      {
        title: "Therapist workflow",
        description:
          "Tools for therapists to manage sessions, children, and assigned activities in one place.",
      },
      {
        title: "Family-friendly experience",
        description:
          "A clear interface for parents and kids — booking, progress, and play without confusion.",
      },
    ],
    tech: ["React Native", "Mobile UX", "Firebase", "Gamification"],
    platforms: ["iOS", "Android"],
    highlights: [
      { title: "Booking", text: "Therapist appointments" },
      { title: "Goals", text: "Assigned & tracked" },
      { title: "Play", text: "Rewards + mini games" },
    ],
    images: [{ src: speech, label: "App overview" }],
  },

  {
    slug: "car-mechanic-app",
    theme: { bg: "#E3BC10", text: "ink" },
    title: "Car Mechanic Finder App",
    tagline: "Connect car owners with nearby mechanics — book, pay, and track.",
    category: "Mobility · Mobile App",
    summary:
      "A full-stack mobile app built with React Native to connect car owners with nearby mechanics. Simplifies booking, payments, and service tracking.",
    problem:
      "Finding a trustworthy mechanic nearby is stressful — especially when you need service fast. Owners waste time calling shops, comparing prices, and guessing availability, while shops struggle to manage bookings and payments cleanly.",
    solution:
      "We built a map-first mobile experience where drivers discover verified mechanics, book appointments, pay securely, and follow service updates — while mechanic profiles, reviews, and live location keep trust and logistics clear.",
    features: [
      {
        title: "Mechanic discovery",
        description: "Find verified mechanics using real-time map integration.",
      },
      {
        title: "Appointment booking",
        description: "Schedule appointments against mechanic availability.",
      },
      {
        title: "Secure payments",
        description: "Make in-app payments with integrated gateways.",
      },
      {
        title: "Reviews & ratings",
        description: "View and leave reviews to ensure quality and trust.",
      },
      {
        title: "Live location tracking",
        description: "GPS-powered shop locations and directions.",
      },
      {
        title: "Mechanic profiles",
        description: "See services, availability, and pricing in one place.",
      },
      {
        title: "Real-time updates",
        description: "Booking confirmations, reminders, and push alerts.",
      },
    ],
    tech: ["React Native", "Firebase", "Google Maps API", "Stripe", "Redux"],
    platforms: ["iOS", "Android"],
    highlights: [
      { title: "Discovery", text: "Clear problem framing" },
      { title: "Build", text: "Ship-ready features" },
      { title: "Launch", text: "Polished release" },
    ],
    images: [
      { src: mechanic1, label: "App screen" },
      { src: mechanic2, label: "Discovery" },
    ],
  },

  {
    slug: "salon-app",
    theme: { bg: "#2438C2", text: "white" },
    title: "Salon App",
    tagline: "Book barbers, browse styles, and pay — all in one mobile app.",
    category: "Lifestyle · Mobile App",
    summary:
      "A full-stack mobile app built with React Native to connect users with nearby barbers. Users can book appointments, view barber styles, make payments, and more.",
    problem:
      "Getting a haircut often means calling around, waiting for confirmation, and hoping the barber has time. Barbers, meanwhile, need a simple way to show their work, manage hours, and collect payments without juggling multiple tools.",
    solution:
      "We shipped a booking-first salon app: clients find nearby barbers, browse style portfolios, reserve slots, and pay in-app. Barbers control availability, showcase cuts, and keep the calendar moving with real-time notifications.",
    features: [
      {
        title: "Barber discovery",
        description: "Find nearby barbers using Google Maps integration.",
      },
      {
        title: "Appointment booking",
        description: "Select preferred barber, service, and time slot.",
      },
      {
        title: "Style showcase",
        description: "Barbers upload and display their latest haircuts and styles.",
      },
      {
        title: "Schedule management",
        description: "Barbers set availability and working hours.",
      },
      {
        title: "Payment integration",
        description: "In-app secure payments through Stripe or similar gateways.",
      },
      {
        title: "Reviews & ratings",
        description: "Customers rate and review barber services.",
      },
      {
        title: "Real-time notifications",
        description: "Confirmations, reminders, and updates instantly.",
      },
    ],
    tech: ["React Native", "Firebase", "Google Maps API", "Stripe", "Redux"],
    platforms: ["iOS", "Android"],
    highlights: [
      { title: "Bookings", text: "Smooth appointment flow" },
      { title: "Payments", text: "Secure checkout" },
      { title: "Trust", text: "Reviews that convert" },
    ],
    images: [
      { src: saloon1, label: "App screen" },
      { src: salon, label: "Demo" },
    ],
  },

  {
    slug: "medical-app",
    theme: { bg: "#14596F", text: "white" },
    title: "WellnessLink App",
    tagline: "Find doctors, book care, and consult by chat or video.",
    category: "Healthcare · Mobile App",
    summary:
      "A full-stack medical appointment booking app built with React Native to connect patients with nearby doctors and clinics — with chat, video consult, payments, and health management in one place.",
    problem:
      "Patients need specialists quickly but bounce between directories, phone lines, and portals. Clinics need scheduling, communication, and payments that don’t live in separate silos.",
    solution:
      "WellnessLink brings discovery, booking, profiles, chat, video consultation, and payments into a single mobile product — so patients get care faster and providers stay organized.",
    features: [
      {
        title: "Doctor & clinic discovery",
        description: "Locate nearby healthcare providers with map integration.",
      },
      {
        title: "Appointment booking",
        description: "Book consultations with available doctors at preferred times.",
      },
      {
        title: "Doctor profiles",
        description: "View specialties, experience, availability, and fees.",
      },
      {
        title: "In-app chat",
        description: "Message doctors before or after appointments for quick queries.",
      },
      {
        title: "Video consultation",
        description: "Attend virtual appointments via secure video calls.",
      },
      {
        title: "Schedule management",
        description: "Doctors manage time slots and availability.",
      },
      {
        title: "Payment integration",
        description: "Secure in-app payments for appointments.",
      },
      {
        title: "Reviews & ratings",
        description: "Patients rate and review healthcare experiences.",
      },
      {
        title: "Real-time notifications",
        description: "Reminders, confirmations, and updates when they matter.",
      },
    ],
    tech: [
      "React Native",
      "Firebase",
      "Google Maps API",
      "Stripe",
      "Redux",
      "WebRTC",
      "Firebase Realtime DB",
    ],
    platforms: ["iOS", "Android"],
    highlights: [
      { title: "Care", text: "Patient-first UX" },
      { title: "Realtime", text: "Chat & video ready" },
      { title: "Scale", text: "Cloud-backed stack" },
    ],
    images: [
      { src: wellness, label: "App screen" },
      { src: wellness2, label: "Care flow" },
      { src: wellnessApp, label: "App experience" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
