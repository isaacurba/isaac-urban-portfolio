import OurChemist from "../assets/images/our-chemist.jpg"
import MovieDownloader from "../assets/images/image.png"
import NOVA from "../assets/images/image copy.png"
import LightCode from "../assets/images/lightCode.png"
import CrispyKitchen from "../assets/images/krispyScreenshot.png"
import EmergencyLocator from "../assets/images/image copy 2.png"
import MagloDashboard from "../assets/images/magloDashboard.png"

export const PROJECT_FILTERS = ["All", "Fullstack", "Frontend", "Backend", "API"]

export const projects = [
  {
    id: "our-chemist",
    name: "Our Chemist",
    subtitle: "Pharmacy Management Console",
    description:
      "A full-stack pharmacy management application built with Java Spring Boot, React, TypeScript, and MongoDB. Designed for community pharmacies, it streamlines counter operations with a structured backend API, fast brand and generic medicine lookup, built-in expiry safeguards, and printable itemized receipts.",
    image: OurChemist,
    url: "https://ourchemo.vercel.app/",
    displayUrl: "ourchemo.vercel.app",
    techs: ["Java", "Spring Boot", "React", "TypeScript", "MongoDB"],
    categories: ["Fullstack", "Backend", "API"],
    featured: true,
    highlights: [
      "Brand & generic medicine lookup",
      "Built-in batch expiry safeguards",
      "Printable itemized customer receipts",
    ],
  },
  {
    id: "maglo-finance",
    name: "Maglo Finance Dashboard",
    subtitle: "Invoicing & Cashflow App",
    description:
      "A modern, responsive invoicing platform built with React that lets users create, organize, and track invoices with clear financial summaries and clean workflow states.",
    image: MagloDashboard,
    url: "https://finacedashboardtalentra.netlify.app/",
    techs: ["React", "Tailwind CSS", "shadcn/ui", "Appwrite"],
    categories: ["Fullstack", "Frontend", "API"],
  },
  {
    id: "emergency-locator",
    name: "Emergency Locator",
    subtitle: "Location-Based Services Finder",
    description:
      "A location-aware platform helping users quickly discover nearby hospitals, police stations, fire stations, and transit hubs, enriched with live weather and traffic context.",
    image: EmergencyLocator,
    url: "https://emergency-app-omega.vercel.app/",
    techs: ["React", "Tailwind CSS", "JavaScript", "REST APIs"],
    categories: ["Frontend", "API"],
  },
  {
    id: "nova",
    name: "NOVA",
    subtitle: "Productivity & Collaboration Platform",
    description:
      "A productivity workspace designed to help teams organize projects, streamline workflows, and turn ideas into measurable progress through a focused, intuitive interface.",
    image: NOVA,
    url: "https://v0-nova-palace.vercel.app/",
    techs: ["React", "JavaScript", "Node.js", "Express"],
    categories: ["Fullstack", "Backend", "API"],
  },
  {
    id: "crispy-kitchen",
    name: "Crispy Kitchen",
    subtitle: "Restaurant Reservation Platform",
    description:
      "A full-stack restaurant web application featuring menu browsing, table reservations, and server-rendered pages backed by a Node.js and Express API.",
    image: CrispyKitchen,
    url: "https://crispy-kitchen-oi0f.onrender.com/",
    techs: ["Node.js", "Express", "EJS"],
    categories: ["Fullstack", "Backend"],
  },
  {
    id: "movie-downloader-pro",
    name: "MovieDownloaderPro",
    subtitle: "TMDB Discovery App",
    description:
      "A Netflix-inspired React application for discovering movies, searching titles in real time, and bookmarking favorites powered by the TMDB API.",
    image: MovieDownloader,
    url: "https://film-finder-eta.vercel.app/",
    techs: ["React", "Tailwind CSS", "TMDB API"],
    categories: ["Frontend", "API"],
  },
  {
    id: "light-code",
    name: "Light Code",
    subtitle: "Figma-to-Code Showcase",
    description:
      "A pixel-accurate implementation of a modern Figma design featuring responsive layouts, balanced typography, and smooth interface transitions.",
    image: LightCode,
    url: "https://light-code-one.vercel.app/",
    techs: ["React", "Tailwind CSS"],
    categories: ["Frontend"],
  },
]
