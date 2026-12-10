import React, { useState } from "react";
import "./Projects.css";

type Project = {
  id: number;
  title: string;
  description: string;
  link?: string;
  image?: string;
  images?: string[];
  tags: string[];
  year: number | string;
  status?: string;
};

const projects: Project[] = [
  {
    id: 0,
    title: "JOM — Mechanic Workshop App",
    description:
      "Co-built a full-stack automobile workshop management app with a three-person team: user authentication, booking system, mechanic profiles, car brand listings, admin dashboard, and contact form.",
    link: "https://jom-gamma.vercel.app/",
    image: "jom.png",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "REST API", "Team Project"],
    year: 2026,
    status: "Live",
  },
  {
    id: 1,
    title: "SoundSnap — Music Recognition",
    description:
      "A React Native mobile application that identifies music playing around the user in real time.",
    image: "soundsnap-home.png",
    tags: ["React Native", "Expo", "Node.js", "Railway", "REST API"],
    year: 2026,
    status: "Live",
  },
  {
    id: 2,
    title: "ShopHUD — E-Commerce Web Application",
    description:
      "A responsive e-commerce frontend with reusable UI components and product pages, integrating REST APIs to retrieve product data across desktop and mobile layouts.",
    link: "https://shophud-frontend.onrender.com/",
    image: "shop.png",
    tags: ["React", "TypeScript", "REST API", "Responsive Design"],
    year: 2025,
    status: "Live",
  },
  {
    id: 3,
    title: "Business Workflow Automation Tool",
    description:
      "Designed and deployed automated business workflows using n8n, with AI-powered pipelines to reduce manual data processing and third-party API integrations across multi-step business processes.",
    image: "ai-book.png",
    link: "https://murphy-automation.vercel.app/#demos",
    tags: ["n8n", "Workflow Automation", "AI Automation", "REST API"],
    year: 2025,
    status: "Live",
  },
  {
    id: 4,
    title: "Digital Shop — E-commerce Marketplace",
    description:
      "A digital products storefront for templates, code snippets, datasets, and guides — with product browsing, search, categories, a shopping cart, and a checkout flow, backed by an Express + Prisma API.",
    link: "https://portfolio-eta-rust-5g0s1ohty3.vercel.app/",
    image: "digital.png",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "Prisma"],
    year: 2026,
    status: "Live",
  },
  {
    id: 5,
    title: "WellSpring.ai — AI Phone Receptionist SaaS",
    description:
      "A full-stack AI receptionist platform for small service businesses: a Node/Express/PostgreSQL backend, a React Native mobile app, a Next.js web dashboard, and a Twilio + Gemini voice pipeline that answers real phone calls, has a natural conversation, and books real appointments — with SMS and email confirmations sent automatically.",
    link: "https://wellspringai.de/",
    image: "web.png",
    tags: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "React Native",
      "Next.js",
      "Twilio",
      "Gemini AI",
      "TypeScript",
    ],
    year: 2026,
    status: "Live",
  },
  {
    id: 6,
    title: "WorkOS AuthKit Extension — Open Source Contribution",
    description:
      "Contributed a new authentication extension to create-awesome-node-app, a CLI scaffolding tool for Next.js/React/Node projects. Added hosted auth via WorkOS AuthKit (sign-in, sign-up, MFA, SSO), integrating with the project's composable middleware architecture. Found and fixed a missing peer dependency that broke production builds, and verified the full sign-in flow end-to-end against a live WorkOS project.",
    link: "https://github.com/Create-Node-App/cna-templates/pull/339",
    image: "scaff.png",
    tags: ["Next.js", "TypeScript", "WorkOS AuthKit", "Open Source"],
    year: 2026,
    status: "Live",
  },
  {
    id: 7,
    title: "PayFast — Digital Wallet App",
    description:
      "A full-stack digital wallet application enabling users to send and receive money, with a Bun/Express/PostgreSQL backend containerized with Docker and deployed on Render, and a React + Vite + Tailwind frontend deployed on Vercel.",
    link: "https://frontend-jade-mu-68.vercel.app/",
    image: "pay.png",
    tags: [
      "React",
      "TypeScript",
      "Bun",
      "Express",
      "PostgreSQL",
      "Docker",
      "Tailwind CSS",
    ],
    year: 2026,
    status: "Live",
  },
  {
    id: 8,
    title: "StoreJavvy — Headless Shopify StoreJavvy",
    description:
      "A headless e-commerce storeJavvy built with Next.js App Router and TypeScript, powered by the Shopify StoreJavvy GraphQL API for live product, collection, and cart data. Features server-rendered product/collection browsing, search, and a cookie-based cart backed by Server Actions for add/update/remove and Shopify-hosted checkout, styled with Tailwind CSS and fully responsive.",
    link: "https://javvy-store-nwr6vxgzx-odionusunobuns-projects.vercel.app/",
    image: "javvy.png",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "GraphQL",
      "Shopify Storefront API",
    ],
    year: 2026,
    status: "In Progress",
  },
  {
    id: 9,
    title: "Wood Music — DJ Equipment E-Commerce Platform",
    description:
      "A full-stack e-commerce platform for DJ gear featuring a Next.js 14 frontend with TypeScript and Tailwind CSS, and an Express backend with Drizzle ORM and PostgreSQL (Neon). Includes product catalog with dynamic pricing in EUR, search/filtering, JWT authentication, and cart management. Backend and frontend deployed to Render and Vercel respectively, with spinning vinyl hero animation and flight-case industrial aesthetic.",
    link: "https://wood-music.vercel.app",
    image: "woodmusic.png",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
      "Neon",
      "Tailwind CSS",
      "Render",
      "Vercel",
    ],
    year: 2026,
    status: "Live",
  },
  {
    id: 10,
    title: "Show Not Tell - Video Production & Visual Strategy",
    description:
      "A responsive website for Show Not Tell, a video production and visual strategy company. Includes a Wistia video message, service presentation, process carousel, FAQ section, contact details, and appointment booking flow. Built with React, TypeScript, Vite, and React Router, with a warm editorial design focused on visual storytelling and direct client conversion.",
    link: "https://github.com/odionmurphy/Show-Not-Tell",
    image: "show.png",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Wistia",
      "Responsive Design",
      "Video Production",
    ],
    year: 2026,
  },
  {
    id: 11,
    title: "Northstar Digital Market - Digital Commerce Platform",
    description:
      "An enterprise-level digital commerce solution to offer digital products and commerce solutions. Includes a product catalog, category filtering and search, product detail pages with features and benefits with pricing and FAQs, sales inquiry form, navigation, cinematic sky backgrounds with animated visual transitions, and product experience designed specifically for Operations, Security, Intelligence, and commerce integrations. Developed with PHP, HTML, CSS, and JavaScript using a dark publishing interface to create clarity, trust, and conversion.",
    link: "https://northstar-bfsw.onrender.com/",
    image: "moon.png",
    tags: [
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
      "Product Catalog",
      "E-commerce",
      "UI/UX",
      "Conversion Design",
    ],
    year: 2026,
  },
  {
    id: 12,
    title: "Tropica - Travel Stay Booking App",
    description:
      "A cross-platform travel stay discovery app built with Expo and React Native from a Figma design. Includes an explore feed with search and category filters, swipeable property photos, a detail sheet with host and facility information, a wishlist for saving stays, trip overviews, an inbox with a host conversation, and a travel profile. Designed with a calm tropical visual style and responsive layouts for Android, iOS, and web. Built with TypeScript, Expo Router, and Expo SDK 58.",
    link: "https://github.com/odionmurphy/Tropical",
    image: "detail.png",
    images: ["explore.png", "detail.png", "figma.png"],
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Figma",
      "Responsive Design",
      "UI/UX",
      "Mobile App",
    ],
    year: 2026,
  },

    {
    id: 13,
    title: "DJ  Booking & Portfolio Platform",
    description:
      "A full-stack booking website for an international DJ, live at djmurphy.de. Clients send event requests through a booking form, and the DJ reviews and approves them in a protected admin dashboard. Includes mixes and live-set videos uploaded straight to Cloudflare R2 with custom audio and video players, an AI booking assistant, a gigs calendar, a press kit, a genre showcase, social links, and the legal pages German law requires, plus cookie-free analytics. Secured with Supabase Auth and Row Level Security, tested with direct API calls. Built with Next.js 16, TypeScript, Tailwind CSS 4, and deployed on Vercel with a custom domain.",
    link: "https://www.djmurphy.de",
    image: "dj.png",
    images: ["dj-home.png", "dj-mixes.png", "dj-booking.png", "dj-dashboard.png"],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Stripe",
      "Cloudflare R2",
      "OpenAI API",
      "Full-Stack",
      "Vercel",
    ],
    year: 2026,
  },


    {
    id: 14,
    title: "ShopLaser: PHP Online Shop",
    description:
      "A German-language demo shop for fashion, shoes and accessories, built with PHP and Smarty templates. Shoppers choose variants and sizes, create an account and pay by card through Stripe Checkout in test mode. Prices are calculated on the server, and signed Stripe webhooks update the order status. Includes hashed passwords, CSRF protection, login rate limiting and database-backed sessions. Runs in a Docker container on Vercel with a MySQL-compatible TiDB Cloud database. Try it with test card 4242 4242 4242 4242, any future date and any CVC.",
    link: "https://smarty-shop-rose.vercel.app/",
    image: "smarty.png",
   
    tags: [
      "PHP",
      "Smarty",
      "JavaScript",
      "CSS",
      "MySQL",
      "TiDB Cloud",
      "Stripe",
      "Docker",
      "Full-Stack",
      "Vercel",
    ],
    year: 2026,
  },

];

type ModalState = { images: string[]; index: number } | null;

export default function Projects() {
  const [modal, setModal] = useState<ModalState>(null);

  return (
    <div className="mx-auto pt-12 pb-6 relative">
      <div className="tech-bg absolute inset-0 -z-10" />
      <div className="color-swirl" aria-hidden />

      <h2 className="text-4xl font-semibold text-center mb-8 text-gray-100">
        My <span className="text-blue-300">Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 project-grid">
        {projects.map((p) => (
          <article
            key={p.id}
            className="project-card group relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/80 via-slate-950/90 to-indigo-950/80 shadow-[0_0_35px_rgba(37,99,235,0.18)] hover:shadow-[0_0_55px_rgba(37,99,235,0.4)] transition-all duration-500 cursor-pointer"
            onClick={() => {
              const imgs = p.images ?? (p.image ? [p.image] : []);
              if (imgs.length) setModal({ images: imgs, index: 0 });
            }}
          >
            {p.image && (
              <div className="project-hero-frame relative">
                <div className="project-hero relative bg-gradient-to-br from-slate-800 to-slate-900">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="object-cover w-full h-64 md:h-80 rounded-t-xl"
                  />
                  {p.status && (
                    <span className="absolute top-3 right-3 bg-black/40 text-sm text-gray-100 px-3 py-1 rounded-full backdrop-blur">
                      {p.status}
                    </span>
                  )}
                </div>
              </div>
            )}
            <div className="relative z-10 p-6 bg-transparent text-gray-100">
              <h3 className="text-2xl font-semibold mb-2 project-title">
                {p.title}
              </h3>
              <div className="text-sm text-gray-300 mb-3">
                {p.year && <span>{p.year} • </span>}
                {p.description}
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.2)] px-3 py-1 rounded-full text-blue-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-block mt-2 px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 shadow-[0_0_25px_rgba(59,130,246,0.25)] hover:scale-[1.02] transition-all"
                >
                  View Project
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {modal && (
        <div
          className="fixed inset-0 bg-black/80 flex flex-col items-center justify-center z-50 cursor-zoom-out"
          onClick={() => setModal(null)}
        >
          <img
            src={modal.images[modal.index]}
            alt="Project"
            className="max-h-[80%] max-w-[90%] rounded-xl shadow-2xl cursor-default"
            onClick={(e) => e.stopPropagation()}
          />

          {modal.images.length > 1 && (
            <div
              className="flex items-center gap-4 mt-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="px-4 py-2 rounded bg-white/10 text-white hover:bg-white/20"
                onClick={() =>
                  setModal({
                    ...modal,
                    index:
                      (modal.index - 1 + modal.images.length) %
                      modal.images.length,
                  })
                }
              >
                ←
              </button>
              <span className="text-white">
                {modal.index + 1} / {modal.images.length}
              </span>
              <button
                className="px-4 py-2 rounded bg-white/10 text-white hover:bg-white/20"
                onClick={() =>
                  setModal({
                    ...modal,
                    index: (modal.index + 1) % modal.images.length,
                  })
                }
              >
                →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
