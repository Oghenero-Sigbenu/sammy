"use client";

import { useState } from "react";

interface ExperienceItem {
  role: string;
  company: string;
  companyLink?: string;
  period: string;
  description: string;
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Lead Product Designer",
    company: "My AI",
    companyLink: "https://www.myai.life/",
    period: "2025 - Present",
    description:
      "Designed user experiences for an agent driven loyalty ecosystem, enhancing engagement, retention, and brand trust across customers and business owners web apps.",
    tags: [
      "Research",
      "Responsive Web Design",
      "Prototyping",
      "Figma",
      "Maze",
      "ChatGPT",
      "United States",
      "12k+ Downloads",
      "4.8 Rating",
    ],
  },
  {
    role: "Senior UI/UX Designer",
    company: "Capital Placement",
    period: "2024 - 2025",
    description:
      "Created an intuitive, AI-powered recruitment experiences that matched interns with the right companies while boosting engagement.",
    tags: [
      "Research",
      "Web App Design",
      "Prototyping",
      "Figma",
      "Maze",
      "Claude",
      "United Kingdom",
      "3k+ Interns Placed",
      "95% Satisfaction Rate",
    ],
  },
  {
    role: "UI/UX Design Mentor",
    company: "Avocademy",
    period: "2024 - 2024",
    description:
      "Mentored junior UI/UX designers, helping them grow their skills and build portfolio-ready projects.",
    tags: [
      "Mentorship",
      "Design Principles",
      "Figma",
      "Meet",
      "ChatGPT",
      "United States",
      "50+ Students",
      "4.8 Course Report",
      "4.8 Career Karma",
      "4.6 Google",
    ],
  },
  {
    role: "UI/UX Designer",
    company: "Parkway",
    period: "2022 - 2023",
    description:
      "Designed Parkway Wallet app and contributed to the overall product experience across mobile and web platforms.",
    tags: [
      "FinTech",
      "Mobile App Design",
      "Design System",
      "Figma",
      "Maze",
      "Nigeria",
      "100k+ Downloads",
      "4.3 Rating",
    ],
  },
];

function ExperienceCard({ item }: { item: ExperienceItem }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative overflow-hidden rounded-2xl transition-all duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{
          padding: isHovered ? "24px" : "0px 24px",
          backgroundColor: isHovered ? "#0a0a0a" : "transparent",
          border: isHovered ? "1px solid #333333" : "1px solid transparent",
        }}
      >
        {/* Orange glow ellipse - hidden by default, visible on hover */}
        <div
          className="absolute -left-20 top-1/2 -translate-y-1/2 h-[388px] w-[388px] rounded-full pointer-events-none transition-opacity duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            background: "rgba(255, 173, 15, 0.4)",
            filter: "blur(300px)",
            opacity: isHovered ? 1 : 0,
          }}
        />

        <div className="relative z-10">
          {/* Title - animates from 64px to 24px on hover */}
          <h3
            className="text-text-primary transition-all duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              fontSize: isHovered
                ? "clamp(18px, 2vw, 24px)"
                : "clamp(28px, 4vw, 64px)",
              lineHeight: "1.3",
            }}
          >
            <span className="font-bold">{item.role}</span>{" "}
            <span className="font-normal">@ </span>
            {item.companyLink ? (
              <a
                href={item.companyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal underline"
                onClick={(e) => e.stopPropagation()}
              >
                {item.company}
              </a>
            ) : (
              <span className="font-normal">{item.company}</span>
            )}
          </h3>

          {/* Expandable content - period, description, tags */}
          <div
            className="overflow-hidden transition-all duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              maxHeight: isHovered ? "500px" : "0px",
              opacity: isHovered ? 1 : 0,
              marginTop: isHovered ? "16px" : "0px",
            }}
          >
            <p className="text-sm font-semibold tracking-[0.9px] text-text-tertiary md:text-lg">
              {item.period}
            </p>
            <p className="mt-3 text-sm font-medium leading-[1.67] text-text-primary md:text-lg">
              {item.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-text-dim bg-[#1a1a1a] px-3 py-1.5 text-xs font-medium tracking-[0.7px] text-text-primary md:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="bg-bg py-20 lg:py-32">
      <div className="mx-auto max-w-[1520px] px-5 xl:px-0">
        <h2 className="text-4xl font-normal text-text-dim">Experience</h2>

        <div className="mt-16 flex flex-col gap-8">
          {experiences.map((item) => (
            <ExperienceCard key={item.company} item={item} />
          ))}

          {/* Resume link */}
          <div className="mt-4 px-6">
            <a
              href="#"
              className="text-[clamp(28px,4vw,64px)] font-bold leading-[1.3] text-text-dim tracking-[3.2px] transition-colors duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-text-primary"
            >
              See more{" "}
              <span className="font-normal tracking-normal">@ Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
