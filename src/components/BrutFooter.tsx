"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export const BrutFooter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="w-full bg-white select-none">
      <div className="grid grid-cols-1 md:grid-cols-12 w-full border-b-2 border-ink-black">
        {/* Cell 1 (4 cols): Red Accent Box with CTA */}
        <Link
          href="/contact"
          className="md:col-span-4 p-8 sm:p-10 md:p-12 bg-accent-red text-ink-black border-b-2 md:border-b-0 md:border-r-2 border-ink-black flex items-center justify-between group hover:bg-ink-black hover:text-white transition-colors"
        >
          <span className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tighter leading-tight max-w-xs">
            LET&apos;S CREATE SOMETHING DIFFERENT.
          </span>
          <ArrowUpRight className="w-8 h-8 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform shrink-0" />
        </Link>

        {/* Cell 2 (5 cols): Newsletter Subscription */}
        <div className="md:col-span-5 p-8 sm:p-10 md:p-12 border-b-2 md:border-b-0 md:border-r-2 border-ink-black flex flex-col justify-center bg-white">
          <span className="font-mono text-xs font-black uppercase text-gray-500 mb-4 tracking-wider">
            SUBSCRIBE TO OUR NEWSLETTER
          </span>

          {subscribed ? (
            <div className="flex items-center gap-2 font-mono text-xs font-black text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>THANK YOU FOR SUBSCRIBING. ZERO SPAM.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch border-2 border-ink-black shadow-brut-sm">
              <input
                required
                type="email"
                placeholder="ENTER YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 min-w-0 px-4 py-3 font-mono text-base sm:text-xs font-bold text-ink-black bg-white focus:outline-none uppercase placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="px-6 sm:px-8 py-3 sm:py-0 bg-ink-black text-white font-mono text-xs font-black uppercase hover:bg-accent-yellow hover:text-ink-black border-t-2 sm:border-t-0 sm:border-l-2 border-ink-black transition-colors cursor-pointer shrink-0"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>

        {/* Cell 3 (3 cols): Social Handles */}
        <div className="md:col-span-3 p-8 sm:p-10 md:p-12 flex flex-col justify-center bg-white font-mono text-xs font-black">
          <span className="text-gray-400 uppercase mb-4 tracking-wider">
            FOLLOW US
          </span>
          <div className="flex flex-wrap items-center gap-3 text-ink-black">
            <a
              href="https://instagram.com/codeclovers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="w-10 h-10 border-2 border-ink-black bg-white hover:bg-accent-yellow flex items-center justify-center shadow-brut-xs transition-all hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://behance.net/codeclovers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
              title="Behance"
              className="w-10 h-10 border-2 border-ink-black bg-white hover:bg-accent-yellow flex items-center justify-center shadow-brut-xs transition-all hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/company/codeclovers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="w-10 h-10 border-2 border-ink-black bg-white hover:bg-accent-yellow flex items-center justify-center shadow-brut-xs transition-all hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://x.com/codeclovers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              title="X (Twitter)"
              className="w-10 h-10 border-2 border-ink-black bg-white hover:bg-accent-yellow flex items-center justify-center shadow-brut-xs transition-all hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
