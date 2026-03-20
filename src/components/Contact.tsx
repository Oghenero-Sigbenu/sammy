"use client";

import { useState } from "react";

interface ContactItem {
  label: string;
  handle: string;
  href: string;
}

const contacts: ContactItem[] = [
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

function ContactCard({ item }: { item: ContactItem }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group cursor-pointer border-b border-bg-element"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="py-4">
        <div className="flex items-center justify-between">
          <h3
            className="text-[clamp(28px,4vw,64px)] font-normal text-text-primary transition-all duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          >
            {item.label}
          </h3>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            className="transition-transform duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              transform: isHovered ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="#808080"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          className="overflow-hidden transition-all duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            maxHeight: isHovered ? "120px" : "0px",
            opacity: isHovered ? 1 : 0,
            marginTop: isHovered ? "8px" : "0px",
          }}
        >
          <a
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={
              item.href.startsWith("http") ? "noopener noreferrer" : undefined
            }
            className="text-[clamp(20px,3vw,64px)] font-normal text-text-primary transition-colors duration-300 hover:text-accent"
          >
            @ {item.handle}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="bg-bg py-20 lg:py-32">
      <div className="mx-auto max-w-[1520px] px-5 xl:px-0">
        <h2 className="text-4xl font-normal text-text-dim">Contact Me</h2>

        <div className="mt-16 flex flex-col">
          {contacts.map((item) => (
            <ContactCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
