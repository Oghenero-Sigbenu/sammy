"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const tools = [
  "Figma",
  "Maze",
  "Trello",
  "Jira",
  "ClickUp",
  "Notion",
  "ChatGPT",
  "Claude",
  "Mixpanel",
];

const skills = [
  "Competitive Analysis",
  "Usability Testing",
  "UI/UX Design",
  "Business Strategy",
  "User Research",
  "Product Strategy",
  "Design System",
  "Interaction Design",
  "Advance Prototyping",
];

const character = ["Team Player", "Communicative", "Humorous"];

const footerContacts = [
  {
    label: "Mail",
    handle: "adetulaowolabi@gmail.com",
    href: "mailto:adetulaowolabi@gmail.com",
  },
  {
    label: "LinkedIn",
    handle: "samueladetula",
    href: "https://linkedin.com/in/samueladetula",
  },
  {
    label: "X (Formerly Twitter)",
    handle: "ade_samuelz",
    href: "https://x.com/ade_samuelz",
  },
];

function TagGroup({ label, tags }: { label: string; tags: string[] }) {
  return (
    <div>
      <h4 className="text-xl font-medium text-text-secondary">{label}</h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-[4px] border border-text-dim/20 px-3 py-1.5 text-sm font-medium tracking-[0.7px] text-text-primary transition-colors duration-300 hover:border-accent/40 hover:bg-accent/5"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* CTA Section */}
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-bg py-20 lg:py-32"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 grid grid-cols-[repeat(auto-fill,80px)] grid-rows-[repeat(auto-fill,80px)]">
          {Array.from({ length: 200 }).map((_, i) => (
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

        <div className="relative z-10 mx-auto max-w-[1520px] px-5 xl:px-0">
          <div className="flex flex-col gap-16 lg:flex-row lg:justify-between">
            {/* Left column */}
            <div
              className="flex max-w-[700px] flex-col gap-8 transition-all duration-1000 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
              }}
            >
              <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-[2.5] text-text-primary text-center lg:text-left">
                Well...we&apos;re here.
              </h2>
              <p className="text-2xl font-normal leading-[1.33] text-text-secondary">
                If you want your product to be a balance between user needs and
                business objective, lets discuss.
              </p>

              {/* Signature */}
              <div className="mt-4 h-24 w-48">
                <Image
                  src="/images/signature.png"
                  alt="Signature"
                  width={192}
                  height={96}
                  className="h-full w-auto object-contain"
                />
              </div>

              {/* Contact links */}
              <div className="mt-4 flex flex-col gap-3">
                {footerContacts.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-2xl font-normal text-text-primary transition-colors duration-300 hover:text-accent"
                  >
                    {c.label}{" "}
                    <span className="text-text-secondary">@ {c.handle}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right column - Skills */}
            <div
              className="flex max-w-[522px] flex-col gap-10 transition-all duration-1000 ease-out delay-200"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
              }}
            >
              <TagGroup label="Tools" tags={tools} />
              <TagGroup label="Industrial Skills" tags={skills} />
              <TagGroup label="Character" tags={character} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bar */}
      <footer className="bg-bg-dark py-3">
        <div className="mx-auto flex max-w-[1520px] items-center justify-center gap-3.5 px-5">
          <span className="text-sm font-medium text-text-primary">
            Samuel Owolabi Adetula
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-text-dim" />
          <span className="text-sm font-medium text-text-primary">2025</span>
          <span className="h-1.5 w-1.5 rounded-full bg-text-dim" />
          <span className="text-sm font-medium text-text-primary">
            Designed In Figma
          </span>
        </div>
      </footer>
    </>
  );
}
