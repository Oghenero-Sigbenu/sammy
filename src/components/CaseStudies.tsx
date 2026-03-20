"use client";

import Image from "next/image";
import { useState } from "react";

interface CaseStudy {
  logo: string;
  mockup: string;
  title: string;
  description: string;
  tags: string[];
  cta: string;
}

const caseStudies: CaseStudy[] = [
  {
    logo: "/images/logo-myai.svg",
    mockup: "/images/casestudy-myai.png",
    title: "Agent driven loyalty ecosystem.",
    description:
      "Designed the whole ecosystem, empowering engagement, retention, and trust across customers and business owners.",
    tags: [
      "Loyalty",
      "AI Agent",
      "Mobile App",
      "Web App",
      "Figma",
      "Maze",
      "United States",
      "12k+ Downloads",
      "4.8 Rating",
    ],
    cta: "Coming Soon",
  },
  {
    logo: "/images/logo-swwipe.svg",
    mockup: "/images/casestudy-swwipe.png",
    title: "Payment service provider.",
    description:
      "Designed Swwipe platform such as payment gateway, mobile app for retail, POS and web management application.",
    tags: [
      "FinTech",
      "Payment Gateway",
      "Mobile App",
      "POS App",
      "Web App",
      "Figma",
      "Maze",
      "Nigeria",
      "5k+ Downloads",
      "4.2 Rating",
    ],
    cta: "Coming Soon",
  },
];

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative h-[500px] md:h-[606px] w-full overflow-hidden rounded-3xl cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image layer - slides down on hover */}
      <div
        className="absolute inset-0 transition-transform duration-[1250ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{
          transform: isHovered ? "translateY(100%)" : "translateY(0%)",
        }}
      >
        {/* Logo at top */}
        <div className="absolute top-6 left-6 z-10 h-8">
          <Image
            src={study.logo}
            alt=""
            width={120}
            height={32}
            className="h-8 w-auto object-contain"
          />
        </div>

        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#93A7AB] to-[#C0D1D0]" />

        {/* Phone mockup */}
        <div className="absolute inset-0 flex items-center justify-center pt-16">
          <div className="relative w-[70%] h-[85%]">
            <Image
              src={study.mockup}
              alt={study.title}
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Text layer - slides up into view on hover */}
      <div
        className="absolute inset-0 flex flex-col justify-center p-8 md:p-10 transition-transform duration-[1250ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{
          transform: isHovered ? "translateY(0%)" : "translateY(100%)",
        }}
      >
        {/* Logo */}
        <div className="mb-6 h-8">
          <Image
            src={study.logo}
            alt=""
            width={120}
            height={32}
            className="h-8 w-auto object-contain"
          />
        </div>

        {/* Title */}
        <h3 className="text-[clamp(24px,3vw,42px)] font-medium text-text-primary">
          {study.title}
        </h3>

        {/* Description */}
        <p className="mt-4 text-[clamp(16px,2vw,32px)] font-normal leading-[1.5] text-text-muted">
          {study.description}
        </p>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[4px] border border-text-dim bg-[#1a1a1a] px-3 py-1.5 text-xs font-medium tracking-[0.7px] text-text-primary md:text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-8 flex items-center gap-3 text-2xl font-medium text-text-primary">
          {study.cta}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="mt-0.5"
          >
            <path
              d="M3 8h10m0 0L9 4m4 4L9 12"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="case-studies" className="bg-bg py-20 lg:py-32">
      <div className="mx-auto max-w-[1520px] px-5 xl:px-0">
        <h2 className="text-4xl font-normal text-text-dim">Case Studies</h2>

        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:gap-24">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.title} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}
