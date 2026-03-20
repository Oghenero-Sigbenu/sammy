"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Fun", href: "#fun" },
  { label: "Contact Me", href: "#contact" },
];

interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:adetulaowolabi@gmail.com",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M2 4l6 4 6-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="1"
          y="3"
          width="14"
          height="10"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/samueladetula",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M4.5 6.5V12M4.5 4V4.01M7.5 12V9C7.5 7.5 9 7 10 7.5C10.5 7.75 11 8.5 11 9.5V12M11 6.5V12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Resume",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M4 1h5l4 4v9a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 1v4h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://x.com/ade_samuelz",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M1 1l5.8 7.4L1 15h1.3l5.1-5.7L12 15h4l-6.2-7.8L15 1h-1.3L9.3 6.4 5 1H1zm2 1h2.1l8 12H11L3 2z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

function SocialButton({ link }: { link: SocialLink }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={link.href}
      target={link.href.startsWith("http") ? "_blank" : undefined}
      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center gap-1 rounded-3xl overflow-hidden transition-all duration-[1022ms] ease-[cubic-bezier(0.4,0,0.6,1)]"
      style={{
        backgroundColor: isHovered ? "#1a1a1a" : "transparent",
        padding: "8px 12px",
        color: isHovered ? "#999999" : "#ffffff",
      }}
      aria-label={link.label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="flex-shrink-0">{link.icon}</span>
      <span
        className="text-xs font-medium text-white underline whitespace-nowrap overflow-hidden transition-all duration-[1022ms] ease-[cubic-bezier(0.4,0,0.6,1)]"
        style={{
          maxWidth: isHovered ? "100px" : "0px",
          opacity: isHovered ? 1 : 0,
          marginLeft: isHovered ? "4px" : "0px",
        }}
      >
        {link.label}
      </span>
    </a>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group relative h-6 overflow-hidden px-3 py-0"
    >
      <div className="flex flex-col transition-transform duration-[625ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-y-[calc(100%+16px)]">
        <span className="text-base font-medium text-text-dim whitespace-nowrap leading-6">
          {label}
        </span>
        <span className="mt-4 text-base font-medium text-text-primary whitespace-nowrap leading-6">
          {label}
        </span>
      </div>
    </a>
  );
}

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-bg/80 backdrop-blur-[100px]">
      <div className="mx-auto flex h-full max-w-[1520px] items-center justify-between px-5 xl:px-0">
        {/* Left: Logo + Nav links */}
        <div className="flex items-center gap-16 lg:gap-24">
          <a href="#" className="flex-shrink-0">
            <Image
              src="/images/logo.svg"
              alt="Sammy"
              width={94}
              height={24}
              priority
            />
          </a>

          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <NavLink key={link.label} label={link.label} href={link.href} />
            ))}
          </div>
        </div>

        {/* Right: Social Icons with expand on hover */}
        <div className="flex items-center gap-2 lg:gap-4">
          {socialLinks.map((link) => (
            <SocialButton key={link.label} link={link} />
          ))}
        </div>
      </div>
    </nav>
  );
}
