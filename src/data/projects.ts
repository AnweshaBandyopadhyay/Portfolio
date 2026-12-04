import bill from "@/assets/BILL.png";
import res from "@/assets/RES.png";
import sky from "@/assets/Sky.png";
import bike from "@/assets/bike.png";
import scontoMockup from "@/assets/sconto-mockup.webp";
import skytellerShot from "@/assets/skyteller-shot.webp";
import ritsBillingMockup from "@/assets/rits-billing-mockup.webp";
import cradiacShot from "@/assets/cradiac-shot.webp";
import ritsRestaurantMockup from "@/assets/rits-restaurant-mockup.webp";
import type { StaticImageData } from "next/image";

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
/** The project's picture: a screenshot, or an ink-wash plate with the title. */
export type ProjectCover =
  | { kind: "image"; src: StaticImageData }
  | { kind: "art"; tone: "ink" | "plum"; label: string };

export interface ProjectHighlight {
  title: string;
  body: string;
}

/**
 * One part of a project that ships on more than one platform, e.g. the
 * website and the mobile app. Each gets its own section on the detail page.
 */
export interface ProjectPlatform {
  /** Section heading, e.g. "The website". */
  name: string;
  intro: string;
  /** Optional button under the intro, e.g. a store listing. */
  link?: { href: string; label: string };
  highlights: ProjectHighlight[];
  stack: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** Category line, e.g. "Fintech · Web + Android + iOS"; shown as "Type". */
  tag: string;
  description: string;
  /** Tech line on the Chapter 02 card. */
  tech: string;
  keywords?: string;
  href?: string;
  cover: ProjectCover;
  cardArt?: { src: StaticImageData; alt: string };
  cardShot?: { src: StaticImageData; url?: string; alt: string };
  role: string;
  place?: string;
  when?: string;
  overview: string;
  /** Single-platform projects: the "Key highlights" points and "Built with" pills. */
  highlights?: ProjectHighlight[];
  stack?: string[];
  /** Multi-platform projects: one section each, in place of highlights and stack. */
  platforms?: ProjectPlatform[];
}

export const projects: Project[] = [
  {
    slug: "sconto-app",
    keywords: "KYS · KYC · Scoins",
    title: "Sconto App",
    tag: "Fintech · Web + Android + iOS",
    description:
      "A lifestyle and rewards app for students: deals from popular brands and local merchants, a prepaid card and wallet, QR payments, rewards and an expense tracker, in one place.",
    tech: "React Native · TypeScript · Next.js",
    href: "https://sconto.ai",
    cover: { kind: "art", tone: "ink", label: "KYS · KYC · Scoins" },
    cardArt: { src: scontoMockup, alt: "Sconto website on a laptop, and the Sconto app on two phones" },
    role: "React Native developer",
    place: "Sconto",
    when: "Apr 2026 — Present",
    overview:
      "A fintech app for students, live on Android and iOS, built by a single frontend developer: the React Native app, the Android native work and the Google Play releases, plus a rebuilt company website, sconto.ai.",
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
        title: "Card, wallet and payments",
        body: "Prepaid-card KYC and card management, wallet top-ups through payment gateways, QR payments and a full transaction history.",
      },
      {
        title: "Rewards and spending",
        body: "Rewards, refer-and-earn with referral tracking, an expense tracker, and deals from brands and local merchants nearby.",
      },
      {
        title: "Analytics from scratch",
        body: "The analytics layer, built on Amplitude: 154 typed events across 12 modules, with funnel timing that leaves out time spent in the background.",
      },
      {
        title: "A marketplace that keeps up",
        body: "Deal and brand images served from a CDN, so the marketplace scrolls smoothly instead of stalling while pictures load.",
      },
      {
        title: "Notifications and deep links",
        body: "Push notifications with Firebase, and QR codes and deep links that open the right screen in the app.",
      },
      {
        title: "Separate dev and production builds",
        body: "Development and production environments kept apart, each with its own build setup.",
      },
      {
        title: "The sconto.ai website",
        body: "The company website, rebuilt in Next.js, with scroll-driven animations and interactive sliders.",
      },
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Kotlin",
      "Android Keystore",
      "Redux Toolkit",
      "Zustand",
      "React Query",
      "React Navigation",
      "Firebase",
      "Amplitude",
      "Lottie",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    slug: "rits-billing-suite",
    keywords: "GST · Invoices · EasyBook",
    title: "RITS Billing Suite",
    tag: "SaaS · Billing · Website + Mobile app",
    description:
      "A billing and accounting suite for small businesses, as a website and a mobile app: GST invoices and quotations, customers, products and stock, barcode scanning and printable bills.",
    tech: "React · React Native · Redux Toolkit",
    cover: { kind: "image", src: bill },
    cardArt: { src: ritsBillingMockup, alt: "RITS Billing Suite dashboard on a laptop and a phone" },
    role: "Front-end & mobile developer",
    place: "Revappayya IT Services",
    when: "Aug 2025 — Mar 2026",
    overview:
      "Billing, inventory and accounting for small and medium businesses, in two parts on the same backend: a website for the desk and a mobile app for the shop floor. Both handle GST invoices, quotations, customers, products and stock.",
    platforms: [
      {
        name: "The website",
        intro:
          "A React website with two modules: Billing Suite for invoices, products, customers and payments, and EasyBook for the accounts.",
        highlights: [
          {
            title: "GST invoicing",
            body: "Invoices with customer and product search, GST, tax-inclusive or tax-exclusive pricing and instant invoices, plus quotations, invoice history and payment status.",
          },
          {
            title: "Barcodes and bulk upload",
            body: "Products looked up with a ZXing barcode scanner, barcodes printed with JsBarcode, and whole catalogues added at once from an Excel template.",
          },
          {
            title: "Print-ready bills",
            body: "Invoice and quotation templates in A3, A4 and thermal-receipt formats, exported with jsPDF.",
          },
          {
            title: "EasyBook accounting",
            body: "A chart of accounts; sales, purchase, payment, receipt and debit/credit-note vouchers; debtor and creditor tracking; inventory, GST and party settings; multi-user businesses.",
          },
          {
            title: "Dashboard and alerts",
            body: "Sales, revenue, GST, invoices and recent activity in Chart.js charts, with low-stock and critical-stock alerts.",
          },
          {
            title: "Sign-in, routes and payments",
            body: "Login, OTP and password recovery, protected and public routes, token and session-expiry handling in Axios, Razorpay subscriptions, and unfinished invoices restored from session storage.",
          },
          {
            title: "Built to reuse",
            body: "Redux Toolkit slices and thunks, shared components, debounced search suggestions, and tables that turn into cards on small screens, with skeletons, toasts and form validation.",
          },
        ],
        stack: [
          "React 19",
          "Vite",
          "Redux Toolkit",
          "React Router",
          "Tailwind CSS",
          "Axios",
          "Chart.js",
          "Framer Motion",
          "jsPDF",
          "JsBarcode",
          "ZXing",
          "Razorpay",
        ],
      },
      {
        name: "The mobile app",
        intro:
          "A React Native (Expo) app for Android and iOS, so a business can make, print and share invoices straight from a phone.",
        link: {
          href: "https://play.google.com/store/apps/details?id=com.rits_app_development.ritsBillingsuite&hl=en_IN",
          label: "Get it on Google Play",
        },
        highlights: [
          {
            title: "Invoices on the go",
            body: "Detailed invoices with state and GST details, discounts, tax-inclusive or tax-exclusive pricing and payment status, a quick-invoice flow, and quotations with validity dates.",
          },
          {
            title: "Scan with the camera",
            body: "Products found and added by scanning their barcode with the phone's camera (Expo Camera), alongside text search and customer suggestions.",
          },
          {
            title: "Print and share",
            body: "HTML invoice and quotation templates in A4, A3, 58 mm and 80 mm thermal formats, previewed, turned into PDFs with Expo Print and shared through the phone's share sheet.",
          },
          {
            title: "Dashboard",
            body: "Revenue, GST collected, invoice counts, recent invoices and low-stock products on one screen.",
          },
          {
            title: "Products and customers",
            body: "Products with stock, GST, HSN/SAC codes and barcodes; customer records; invoice history with status updates; profile and subscription management.",
          },
          {
            title: "Sessions that stay",
            body: "Login, registration, OTP and password reset; sessions restored from AsyncStorage; Axios interceptors that handle expired sessions and subscriptions.",
          },
          {
            title: "A smooth feel",
            body: "Loading skeletons, toasts, pull-to-refresh and API error handling, on feature-based modules with Redux Toolkit, and releases built with EAS Build.",
          },
        ],
        stack: [
          "React Native",
          "Expo",
          "React 19",
          "Redux Toolkit",
          "React Navigation",
          "Axios",
          "AsyncStorage",
          "Expo Camera",
          "Expo Print",
          "Expo Sharing",
          "EAS Build",
        ],
      },
    ],
  },
  {
    slug: "rits-restaurant-suite",
    keywords: "KOT · Admin · Waiter",
    title: "RITS Restaurant Suite",
    tag: "SaaS · Restaurant POS",
    description:
      "A restaurant management platform that takes an order from the menu to the kitchen to the bill, with its own screens for customers, waiters, the kitchen, managers, owners and platform admins.",
    tech: "React · Redux Toolkit · Socket.IO",
    cover: { kind: "image", src: res },
    cardArt: { src: ritsRestaurantMockup, alt: "RITS Restaurant Suite landing page on a desktop monitor" },
    role: "Front-end developer",
    place: "Revappayya IT Services",
    when: "Aug 2025 — Mar 2026",
    overview:
      "A role-based platform that runs a restaurant's whole service, from browsing the menu and ordering at the table to the kitchen, the bill and the owner's reports. Designed from scratch, with a responsive front end.",
    highlights: [
      {
        title: "Designed from scratch",
        body: "The whole interface, from the customer's menu to the staff dashboards, designed and then built.",
      },
      {
        title: "Six roles, one order",
        body: "Separate layouts and routes for customers, waiters, kitchen staff, managers, owners and platform admins, each seeing its own part of the same order.",
      },
      {
        title: "Live updates with Socket.IO",
        body: "New orders and status changes reach waiters, the kitchen and managers as they happen, with no refreshing.",
      },
      {
        title: "Ordering for customers",
        body: "Scan a QR code at the table, browse the menu, add add-ons and coupons, pay, and look back through past orders.",
      },
      {
        title: "The kitchen and the floor",
        body: "A KOT (kitchen order ticket) screen, table and station management, and self-checkout.",
      },
      {
        title: "Bills and reports",
        body: "80 mm thermal-printer invoices, PDF export with jsPDF and html2canvas, and reports with Chart.js.",
      },
      {
        title: "Running the business",
        body: "Dashboards for menus and categories, staff profiles, subscriptions, customer CRM, coupons, table availability and onboarding new restaurants.",
      },
      {
        title: "Built to reuse",
        body: "Shared UI components, REST APIs called through Axios, and app state kept in Redux Toolkit.",
      },
    ],
    stack: ["React 19", "Redux Toolkit", "React Router", "Socket.IO", "Tailwind CSS", "Axios", "Chart.js", "jsPDF", "Vite"],
  },
  {
    slug: "skyteller",
    keywords: "Live data · Any city · Local time",
    title: "SkyTeller",
    tag: "Weather dashboard · Web app",
    description:
      "A weather website with live conditions, hourly and weekly forecasts, air quality and a weather map, for where you are or any city you search.",
    tech: "React · Leaflet · Tailwind CSS",
    href: "https://anweshabandyopadhyay.github.io/SkyTeller/",
    cover: { kind: "image", src: sky },
    cardShot: { src: skytellerShot, url: "anweshabandyopadhyay.github.io/SkyTeller", alt: "SkyTeller weather dashboard with the daily and hourly forecast" },
    role: "Front-end developer",
    place: "Personal project",
    overview:
      "A weather dashboard that pulls from several weather, air-quality, map and location services and fits it all on one screen, with every time shown in the chosen city's own time zone.",
    highlights: [
      {
        title: "Your location, or any city",
        body: "Finds you with the browser's location and names the place by reverse lookup. Search suggests cities as you type, with the requests debounced.",
      },
      {
        title: "One location, every panel",
        body: "The chosen place lives in React Context, so the forecasts, stats, map and sun times all switch together when it changes.",
      },
      {
        title: "Five data sources, one screen",
        body: "Open-Meteo for forecasts, air quality and city search, Nominatim for place names and the Sunrise-Sunset API for daylight, all turned into one dashboard.",
      },
      {
        title: "Times that match the place",
        body: "The clock, the 11-hour and 7-day forecasts, and sunrise and sunset all show local time for the chosen city, using Luxon and tz-lookup.",
      },
      {
        title: "Every reading at a glance",
        body: "Temperature and feels-like, humidity, wind, pressure, visibility, rain, dew point, UV index and PM10, with day and night icons.",
      },
      {
        title: "A sky that changes with the weather",
        body: "The background follows the weather and the time of day, behind glass-style cards, with loading skeletons while data comes in.",
      },
      {
        title: "Maps",
        body: "An OpenStreetMap view built with Leaflet that opens out into a full Windy forecast map.",
      },
      {
        title: "Recent places",
        body: "Cards for the cities you've searched, so you can jump back to one in a single tap.",
      },
    ],
    stack: ["React 19", "Context API", "Vite", "Tailwind CSS", "Leaflet", "Luxon", "Open-Meteo API"],
  },
  {
    slug: "cradiac-bikes",
    keywords: "Catalogue · Cart · Checkout",
    title: "Cradiac Bikes",
    tag: "E-commerce · Web app",
    description:
      "An online bicycle store: browse bikes by category, open any model for its specs and price, and fill a cart through to checkout.",
    tech: "React · React Router · Tailwind CSS",
    href: "https://anweshabandyopadhyay.github.io/Cradiac-Bikes/",
    cover: { kind: "image", src: bike },
    cardShot: { src: cradiacShot, url: "anweshabandyopadhyay.github.io/Cradiac-Bikes", alt: "Cradiac Bikes home page: \"Ride in Style\" with a black mountain bike" },
    role: "Frontend developer",
    place: "Personal project",
    overview:
      "A bicycle store designed and built solo in React: mountain, hybrid, city, women's and kids' bikes, a page for every model, and a cart that keeps its total up to date as you shop.",
    highlights: [
      {
        title: "One catalogue, many pages",
        body: "Every bike's name, category, price, description and pictures live in one JSON file, which feeds the category pages, bestsellers, new arrivals and related bikes.",
      },
      {
        title: "A page for every bike",
        body: "Category and product pages are built from the URL with React Router, and each new page opens back at the top.",
      },
      {
        title: "A cart with no extra libraries",
        body: "Cart state lives in React Context: change quantities, remove bikes, watch the total update, and see an empty state once it's clear.",
      },
      {
        title: "A simulated checkout",
        body: "Placing an order shows a confirmation, empties the cart and takes you back to the home page.",
      },
      {
        title: "Shopping by video",
        body: "An interactive video collection and product carousels built with React Slick.",
      },
      {
        title: "One look throughout",
        body: "A green-and-charcoal identity carried by shared banners, cards, carousels and footers, with a sticky nav that marks the page you're on.",
      },
    ],
    stack: ["React 19", "React Router", "Context API", "Vite", "Tailwind CSS", "React Slick"],
  },
];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
