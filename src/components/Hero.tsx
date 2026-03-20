"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const tags = [
  { icon: "🇬🇧", label: "United Kingdom" },
  { icon: "🇺🇸", label: "United States" },
  { icon: "🇳🇬", label: "Nigeria" },
  { icon: null, label: "12k+ Downloads", iconType: "shopify" },
  {
    icon: null,
    label: "100k+ Downloads  •  4.8 star Rating",
    iconType: "play",
  },
  { icon: null, label: "Google UX Specialist", iconType: "google" },
  { icon: null, label: "Figma", iconType: "figma" },
  { icon: null, label: "User Research" },
  { icon: null, label: "Design System" },
  { icon: null, label: "Business Strategy" },
  { icon: null, label: "Team Player" },
];

function TagIcon({ type }: { type?: string }) {
  if (!type) return null;
  const icons: Record<string, React.ReactNode> = {
    shopify: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M13.5 3.5L12 2l-2.5 1L7 2 5.5 3.5 4 4l.5 2.5L3 9l2 2 .5 2.5 2 .5 1.5 2 2.5-1L14 16l1.5-2 2-.5.5-2.5 2-2-1.5-2.5L19 4l-2-.5L15.5 2 13 3l.5.5z"
          stroke="#FFAD0F"
          strokeWidth="1"
        />
      </svg>
    ),
    play: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M6 3.5L16 10L6 16.5V3.5Z"
          fill="#FFAD0F"
          stroke="#FFAD0F"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    ),
    google: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 4a6 6 0 104.2 1.8L10 10"
          stroke="#FFAD0F"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    figma: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="2.5" stroke="#FFAD0F" strokeWidth="1.5" />
        <rect
          x="7"
          y="2"
          width="6"
          height="6"
          rx="3"
          stroke="#FFAD0F"
          strokeWidth="1.5"
        />
        <rect
          x="7"
          y="12"
          width="6"
          height="6"
          rx="3"
          stroke="#FFAD0F"
          strokeWidth="1.5"
        />
      </svg>
    ),
  };
  return icons[type] || null;
}

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Staggered entrance animation
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-bg pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid grid-cols-[repeat(auto-fill,80px)] grid-rows-[repeat(auto-fill,80px)]">
        {Array.from({ length: 300 }).map((_, i) => (
          <div key={i} className="flex items-center justify-center">
            <Image
              src="/images/burst.svg"
              alt=""
              width={80}
              height={80}
              className="opacity-100"
            />
          </div>
        ))}
      </div>

      {/* Golden Glow - pulses subtly */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[880px] rounded-full bg-accent/[0.24] blur-[600px] pointer-events-none animate-[glow-pulse_4s_ease-in-out_infinite]" />

      {/* Content with staggered entrance */}
      <div className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-center gap-16 px-5 pt-24 pb-32 xl:px-0">
        <h1
          className="text-center text-[clamp(48px,10vw,174px)] font-bold leading-[1] text-text-primary transition-all duration-1000 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
          }}
        >
          Hello! I&apos;m Sammy.
        </h1>

        <p
          className="max-w-[1520px] text-[clamp(20px,3.5vw,48px)] font-medium leading-[1.5] text-text-primary transition-all duration-1000 ease-out delay-200"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
          }}
        >
          I create user centered design solutions that bridge user needs with
          business objectives to deliver measurable impact.
        </p>

        {/* Tags with staggered entrance */}
        <div className="flex flex-wrap gap-4">
          {tags.map((tag, i) => (
            <div
              key={tag.label}
              className="flex items-center gap-2 rounded-lg border border-text-dim/20 bg-bg px-4 py-4 text-text-primary transition-all duration-500 ease-out hover:border-accent/40 hover:bg-accent/5"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${400 + i * 50}ms`,
              }}
            >
              {tag.icon && <span className="text-xl">{tag.icon}</span>}
              {tag.iconType && <TagIcon type={tag.iconType} />}
              <span className="text-base font-medium md:text-2xl">
                {tag.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
