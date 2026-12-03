import bill from "@/assets/BILL.png";
import res from "@/assets/RES.png";
import sky from "@/assets/Sky.png";
import bike from "@/assets/bike.png";
import scontoMockup from "@/assets/sconto-mockup.webp";
import skytellerShot from "@/assets/skyteller-shot.webp";
import ritsBillingMockup from "@/assets/rits-billing-mockup.webp";
import cradiacShot from "@/assets/cradiac-shot.webp";
import ritsRestaurantMockup from "@/assets/rits-restaurant-mockup.webp";

/*
  Every project in Chapter 02. The carousel uses the short fields
  (title, tag, description, tech, cover); the detail page at /work/<slug>
  also shows role, when, overview, highlights and stack.

  `keywords` is the small line under the title watermark on the Chapter 02 card.
  `cardArt` (optional) is a cut-out picture (transparent background), such as
  device mockups. A card with one switches to the showcase layout on large
  screens: text on the left, the picture on the right.
  `cardShot` (optional) is a website screenshot shown in a small browser
  window at the top of the card ({ src, url, alt }; `url` is the address bar
  text, optional: leave it out and the bar is left blank).

  Optional fields: href, when, highlights. Anything left out simply
  isn't shown on the detail page.
*/
export const projects = [
  {
    slug: "sconto-app",
    keywords: "KYS · KYC · Scoins",
    title: "Sconto App",
    tag: "Fintech · Web + Android + iOS",
    description:
      "A savings app for students, with deals from popular brands and a community built around making money go further.",
    tech: "React Native · TypeScript · Next.js",
    href: "https://sconto.ai",
    cover: { kind: "art", tone: "ink", label: "KYS · KYC · Scoins" },
    cardArt: { src: scontoMockup, alt: "Sconto website on a laptop, and the Sconto app on two phones" },
    role: "Frontend developer",
    place: "Sconto",
    when: "Apr 2026 — Present",
    overview:
      "A fintech app for students, live on Android and iOS. I'm the only frontend developer on it: I build the React Native app, own the Android native work and handle the Google Play releases. I also rebuilt the company website, sconto.ai.",
    highlights: [
      {
        title: "Know Your Student (KYS)",
        body: "A 3-step verification flow: DigiLocker Aadhaar, college ID and a selfie face-match, with status polling and a way back in when a check is rejected.",
      },
      {
        title: "Hardware-backed device binding",
        body: "A custom Kotlin module on Android Keystore / StrongBox ties an account to a device, alongside MPIN, screen guards and idle auto-lock.",
      },
      {
        title: "Analytics from scratch",
        body: "Built the analytics layer on Amplitude: 154 typed events across 12 modules, with funnel timing that leaves out time spent in the background.",
      },
      {
        title: "A faster marketplace",
        body: "Traced the marketplace lag to image loading and drove the move to CDN-served images.",
      },
      {
        title: "Money features",
        body: "Prepaid-card KYC, rewards, refer-and-earn and an expense tracker.",
      },
      {
        title: "The sconto.ai website",
        body: "Rebuilt the company website in Next.js, with scroll-driven animations and interactive sliders.",
      },
    ],
    stack: ["React Native", "Kotlin", "Android Keystore", "Amplitude", "Next.js", "Tailwind CSS"],
  },
  {
    slug: "rits-billing-suite",
    keywords: "Forms · Tables · Invoices",
    title: "RITS Billing Suite",
    tag: "SaaS · Billing",
    description:
      "A billing and inventory suite for sellers, with product tracking, invoices, quotations and barcode scanning, on both app and web.",
    tech: "React · Redux Toolkit · Tailwind CSS",
    cover: { kind: "image", src: bill },
    cardArt: { src: ritsBillingMockup, alt: "RITS Billing Suite dashboard on a laptop and a phone" },
    role: "Front-end developer",
    place: "Revappayya IT Services",
    when: "Aug 2025 — Mar 2026",
    overview:
      "A billing platform for businesses, built in React with shared building blocks so new screens came together quickly.",
    highlights: [
      {
        title: "Reusable building blocks",
        body: "Forms, dropdowns and tables made once and used across the platform.",
      },
      {
        title: "API-driven billing",
        body: "Billing workflows wired to the backend, ending in invoice generation.",
      },
      {
        title: "Predictable state",
        body: "App state managed with Redux Toolkit.",
      },
    ],
    stack: ["React", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    slug: "rits-restaurant-suite",
    keywords: "KOT · Admin · Waiter",
    title: "RITS Restaurant Suite",
    tag: "SaaS · Restaurant POS",
    description:
      "Multi-outlet restaurant ordering and billing, connecting admins, waiters, customers and the kitchen.",
    tech: "React · Redux Toolkit · Tailwind CSS",
    cover: { kind: "image", src: res },
    cardArt: { src: ritsRestaurantMockup, alt: "RITS Restaurant Suite landing page on a desktop monitor" },
    role: "Front-end developer",
    place: "Revappayya IT Services",
    when: "Aug 2025 — Mar 2026",
    overview:
      "A restaurant point-of-sale and order system that follows an order from the moment it's placed to the final invoice.",
    highlights: [
      {
        title: "Four modules, one order",
        body: "KOT (kitchen order tickets), Admin, Customer and Waiter modules, each showing its part of the same order.",
      },
      {
        title: "Creation to invoice",
        body: "The whole order lifecycle covered in one flow.",
      },
      {
        title: "Shared components",
        body: "Reusable forms, dropdowns and tables, with state in Redux Toolkit.",
      },
    ],
    stack: ["React", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    slug: "skyteller",
    keywords: "Dense data · Easy flow",
    title: "SkyTeller",
    tag: "Product interface",
    description:
      "A weather website with live conditions, hourly and weekly forecasts, air quality and an weather map, for any city.",
    tech: "React · Tailwind CSS",
    href: "https://anweshabandyopadhyay.github.io/SkyTeller/",
    cover: { kind: "image", src: sky },
    cardShot: { src: skytellerShot, url: "anweshabandyopadhyay.github.io/SkyTeller", alt: "SkyTeller weather dashboard with the daily and hourly forecast" },
    role: "Front-end developer",
    place: "Revappayya IT Services",
    overview:
      "A production interface for Revappayya IT Services, designed to hold a lot of data while staying easy to move through.",
    stack: ["React", "Tailwind CSS"],
  },
  {
    slug: "cradiac-bikes",
    keywords: "Responsive · API sync",
    title: "Cradiac Bikes",
    tag: "Web experience",
    description: "A static e-commerce website for bicycles, with a clean layout for showcasing products.",
    tech: "React · Tailwind CSS",
    cover: { kind: "image", src: bike },
    cardShot: { src: cradiacShot, alt: "Cradiac Bikes home page: \"Ride in Style\" with a black mountain bike" },
    role: "Frontend developer",
    overview: "A responsive product site focused on smooth interaction and clean API syncing.",
    stack: ["React", "Tailwind CSS"],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
