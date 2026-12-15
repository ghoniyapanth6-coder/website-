"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star, CheckCircle2, Globe } from "lucide-react";

interface Testimonial {
  number: string;
  author: string;
  title: string;
  company: string;
  location: string;
  category: string;
  avatarInitials: string;
  avatarBg: string;
  metricBadge: string;
  metricDetail: string;
  quote: string;
  rating: number;
  contractId: string;
  websiteUrl: string;
  techStack: string[];
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    number: "01",
    author: "Rohan Mehta",
    title: "Founder",
    company: "KathaCraft Studio",
    location: "Ahmedabad, Gujarat",
    category: "E-COMMERCE & SEO",
    avatarInitials: "RM",
    avatarBg: "bg-accent-yellow text-ink-black",
    metricBadge: "+68% ORGANIC TRAFFIC",
    metricDetail: "1.1s Page Load • Clean Product Catalog",
    quote:
      "We moved our handicraft store from a slow template site to a custom Next.js build. Initial setup took a few extra days to fine-tune the shipping rules, but page speed improved right away and our Google search inquiries grew steadily over the next two months.",
    rating: 5,
    contractId: "WEB-4091",
    websiteUrl: "https://kathacraft.in",
    techStack: ["Next.js", "Technical SEO", "Razorpay", "Tailwind CSS"],
  },
  {
    number: "02",
    author: "Neha Deshmukh",
    title: "Operations Lead",
    company: "MedTrack Clinics",
    location: "Pune, Maharashtra",
    category: "CUSTOM SOFTWARE",
    avatarInitials: "ND",
    avatarBg: "bg-accent-red text-white",
    metricBadge: "35% FASTER BOOKINGS",
    metricDetail: "Patient Portal + WhatsApp Alerts",
    quote:
      "CodeClovers built our appointment and billing dashboard from scratch. Our staff needed a bit of training on the new reports view, and they stayed patient through two rounds of revisions. Everything runs smoothly on mobile and desktop now.",
    rating: 4,
    contractId: "SW-8820",
    websiteUrl: "https://medtrackclinics.in",
    techStack: ["React", "Node.js", "MongoDB", "REST API"],
  },
  {
    number: "03",
    author: "Vikramaditya Jadeja",
    title: "Managing Director",
    company: "Saurashtra Precision Tools",
    location: "Rajkot, Gujarat",
    category: "B2B PORTAL & SEO",
    avatarInitials: "VJ",
    avatarBg: "bg-ink-black text-accent-yellow",
    metricBadge: "2.4x EXPORT INQUIRIES",
    metricDetail: "Multi-Currency Catalog • Fast Indexing",
    quote:
      "Being based in Rajkot, it was easy to sit down with their team and explain our industrial product specs. They structured our catalog properly for Google indexing and made the RFQ form simple for overseas buyers to use.",
    rating: 5,
    contractId: "B2B-1049",
    websiteUrl: "https://saurashtraprecision.com",
    techStack: ["Next.js", "SEO Schema", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "04",
    author: "Daniela Weber",
    title: "Product Manager",
    company: "NordicLedger App",
    location: "Berlin, Germany",
    category: "SAAS WEB APP",
    avatarInitials: "DW",
    avatarBg: "bg-accent-yellow text-ink-black",
    metricBadge: "42% LESS SUPPORT TICKETS",
    metricDetail: "Clean Onboarding • Role Permissions",
    quote:
      "Solid engineering work and clear communication across time zones. A couple of minor UI edge cases came up during QA, which they fixed the same afternoon. Overall a very reliable team for full-stack TypeScript work.",
    rating: 4,
    contractId: "SAAS-7103",
    websiteUrl: "https://nordicledger.io",
    techStack: ["Next.js App Router", "PostgreSQL", "TypeScript", "Tailwind"],
  },
  {
    number: "05",
    author: "Karanbir Singh",
    title: "Co-Founder",
    company: "FreshBasket Logistics",
    location: "Surat, Gujarat",
    category: "SOFTWARE & INVENTORY",
    avatarInitials: "KS",
    avatarBg: "bg-ink-black text-white",
    metricBadge: "99.9% ORDER SYNC",
    metricDetail: "Live Stock Dashboard • GST Invoices",
    quote:
      "Our old spreadsheet workflow was causing daily stock mismatches. Their custom inventory software automated GST billing and warehouse tracking without slowing down our dispatch team.",
    rating: 5,
    contractId: "ERP-3312",
    websiteUrl: "https://freshbasketlogistics.in",
    techStack: ["Node.js", "Express", "MongoDB", "Next.js"],
  },
  {
    number: "06",
    author: "Priya Nair",
    title: "Marketing Head",
    company: "Veritas EduTech",
    location: "Bengaluru, Karnataka",
    category: "SEO & LANDING PAGES",
    avatarInitials: "PN",
    avatarBg: "bg-accent-red text-white",
    metricBadge: "+54% COURSE SIGNUPS",
    metricDetail: "Core Web Vitals 98/100 • Clean URLs",
    quote:
      "They audited our entire site, fixed duplicate meta tags, and rebuilt our course landing pages. Rankings took about six weeks to climb, which is realistic for SEO, and our cost per lead has dropped noticeably since then.",
    rating: 4,
    contractId: "SEO-9024",
    websiteUrl: "https://veritasedu.in",
    techStack: ["Next.js SSR", "Technical SEO", "JSON-LD", "Analytics"],
  },
];

export const TestimonialsSection: React.FC = () => {
  // Start index for the 3 cards in the single row on desktop (0 to 3)
  const [startIndex, setStartIndex] = useState<number>(0);

  const totalCards = TESTIMONIALS_DATA.length;
  const cardsPerPage = 3;
  const maxStartIndex = totalCards - cardsPerPage;

  const handlePrev = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : maxStartIndex));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev < maxStartIndex ? prev + 1 : 0));
  };

  // 3 cards currently visible in the row
  const visibleCards = TESTIMONIALS_DATA.slice(startIndex, startIndex + cardsPerPage);

  return (
    <section id="testimonials" className="w-full bg-white border-b-2 border-ink-black select-none">
      {/* ========================================================= */}
      {/* 1. SECTION HEADER WITH NAVIGATION CONTROLS                */}
      {/* ========================================================= */}
      <div className="py-10 sm:py-14 lg:py-16 px-6 sm:px-10 lg:px-16 border-b-2 border-ink-black bg-[#FAF9F5] flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-3xl">
          <div className="font-mono text-xs font-black uppercase tracking-widest text-accent-red mb-3">
            // 05 • CLIENT REVIEWS & VERIFIED IMPACT
          </div>

          <h2 className="font-headline font-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-ink-black leading-[0.95] mb-4">
            PROVEN BY CLIENTS<span className="text-accent-red">.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
            Real-world performance metrics, conversion gains, and architectural feedback from engineering leaders.
          </p>
        </div>

        {/* Carousel Navigation Controls in Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
          {/* Card counter */}
          <div className="font-mono text-xs font-black uppercase text-ink-black bg-white px-3.5 py-2 border-2 border-ink-black shadow-brut-xs">
            CARDS {String(startIndex + 1).padStart(2, "0")}—{String(startIndex + cardsPerPage).padStart(2, "0")} / {String(totalCards).padStart(2, "0")}
          </div>

          {/* Navigation Arrows */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              title="Previous reviews"
              className="w-11 h-11 border-2 border-ink-black bg-white hover:bg-accent-yellow active:scale-95 flex items-center justify-center font-black transition-all shadow-brut-xs cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              title="Next reviews"
              className="w-11 h-11 border-2 border-ink-black bg-accent-yellow hover:bg-ink-black hover:text-accent-yellow active:scale-95 flex items-center justify-center font-black transition-all shadow-brut-xs cursor-pointer"
            >
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. SINGLE ROW OF TESTIMONIAL CARDS (3 Cards in One Row)  */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-ink-black bg-white">
        {visibleCards.map((t) => (
          <div
            key={t.number}
            className="p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-white hover:bg-[#FAF9F5] transition-colors group"
          >
            <div>
              {/* Card Top Row: Number, Category Tag & Star Rating */}
              <div className="flex items-center justify-between pb-4 border-b-2 border-ink-black/20 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="font-condensed font-bold text-xl sm:text-2xl text-accent-red leading-none">
                    {t.number}
                  </span>
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-neutral-100 border border-ink-black text-ink-black">
                    {t.category}
                  </span>
                </div>

                {/* Star Rating */}
                <div className="flex items-center gap-0.5 text-accent-red">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < t.rating
                          ? "fill-accent-red stroke-accent-red"
                          : "fill-transparent stroke-neutral-300"
                      }`}
                    />
                  ))}
                  <span className="font-mono text-[11px] font-black text-ink-black ml-1">
                    {t.rating}.0
                  </span>
                </div>
              </div>

              {/* Bold ROI Metric Banner */}
              <div className="p-3 bg-accent-yellow border-2 border-ink-black shadow-brut-xs mb-6">
                <div className="font-mono text-xs sm:text-sm font-black uppercase text-ink-black tracking-tight">
                  {t.metricBadge}
                </div>
                <div className="font-mono text-[10px] font-bold text-ink-black/80 uppercase mt-0.5">
                  {t.metricDetail}
                </div>
              </div>

              {/* Client Quote in Clean, Readable Typography */}
              <p className="font-sans text-sm sm:text-base text-neutral-800 leading-relaxed font-normal mb-8 italic">
                "{t.quote}"
              </p>
            </div>

            {/* Author Credentials & Tech Stack Footer */}
            <div className="pt-5 border-t-2 border-ink-black/20 mt-auto">
              {/* Author Row */}
              <div className="flex items-center gap-3.5 mb-4">
                {/* Initials Avatar Square */}
                <div
                  className={`w-11 h-11 border-2 border-ink-black flex items-center justify-center font-display font-black text-sm uppercase shrink-0 shadow-xs ${t.avatarBg}`}
                >
                  {t.avatarInitials}
                </div>

                <div className="min-w-0">
                  <div className="font-display font-black text-base uppercase tracking-tight text-ink-black leading-tight truncate">
                    {t.author}
                  </div>
                  <div className="font-sans text-xs font-semibold text-neutral-600 truncate mt-0.5">
                    {t.title} • {t.company}
                  </div>
                  <div className="font-mono text-[10px] text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>CONTRACT #{t.contractId} • {t.location}</span>
                  </div>
                </div>
              </div>

              {/* Client Website Link */}
              {t.websiteUrl && (
                <a
                  href={t.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-paper-beige hover:bg-accent-yellow border border-ink-black font-mono text-[11px] font-black text-ink-black transition-colors w-fit"
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.websiteUrl.replace(/^https?:\/\//, "")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {t.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-white border border-ink-black font-mono text-[10px] font-bold text-ink-black uppercase shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================================= */}
      {/* 3. CARD PAGINATION INDICATORS & DIRECT JUMP ROW           */}
      {/* ========================================================= */}
      <div className="border-t-2 border-ink-black bg-white py-4 px-6 sm:px-10 lg:px-16 flex flex-wrap items-center justify-between gap-4">
        {/* Clickable Card Step Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-black uppercase text-gray-500 mr-2 hidden sm:inline">
            SELECT CLIENT:
          </span>
          {TESTIMONIALS_DATA.map((item, idx) => {
            const isCardActive = idx >= startIndex && idx < startIndex + cardsPerPage;

            return (
              <button
                key={item.number}
                type="button"
                onClick={() => {
                  const newStart = Math.min(idx, maxStartIndex);
                  setStartIndex(newStart);
                }}
                className={`px-3 py-1 font-mono text-xs font-black border-2 border-ink-black transition-all cursor-pointer ${
                  isCardActive
                    ? "bg-accent-yellow text-ink-black shadow-brut-xs translate-y-[-1px]"
                    : "bg-white text-gray-500 hover:text-ink-black hover:bg-neutral-100"
                }`}
              >
                {item.number}
              </button>
            );
          })}
        </div>

        {/* Overall Rating & Direct CTA Link */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 font-mono text-xs font-bold text-neutral-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>4.5 / 5.0 AVERAGE RATING FROM VERIFIED CLIENTS</span>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-black text-white hover:bg-accent-yellow hover:text-ink-black border-2 border-ink-black font-mono text-xs font-black uppercase transition-colors shadow-brut-xs cursor-pointer"
          >
            <span>START A PROJECT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};