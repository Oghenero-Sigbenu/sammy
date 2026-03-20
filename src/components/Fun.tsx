"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const funPhotos = [
  {
    src: "/images/fun-1.jpg",
    caption:
      "Spaghetti Bolognese with tomato based meat sauce, I love Italian cuisine.",
  },
  {
    src: "/images/fun-2.jpg",
    caption:
      "I know Ayo game might look confusing but its quite simple and fun to play.",
  },
  {
    src: "/images/fun-3.jpg",
    caption: "Representation of a Hanok, traditional Korean room.",
  },
  {
    src: "/images/fun-4.jpg",
    caption:
      "If I was royalty and born during the Joseon dynasty era, this is how I'd look.",
  },
  {
    src: "/images/fun-5.jpg",
    caption: "Nothing beats a peaceful sight of nature.",
  },
  {
    src: "/images/fun-6.jpg",
    caption:
      "I can not over emphasise how important it is to exercise and stay active.",
  },
  {
    src: "/images/fun-7.jpg",
    caption: "By now you already know I love sight seeing and travelling.",
  },
];

export default function Fun() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse drag scrolling
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => setIsDragging(false);

  // Auto-scroll hint animation
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const pulse = () => {
      el.scrollTo({ left: 60, behavior: "smooth" });
      setTimeout(() => {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }, 800);
    };
    const timeout = setTimeout(pulse, 2000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section id="fun" className="bg-bg py-20 lg:py-32">
      {/* Header */}
      <div className="mx-auto max-w-[1520px] px-5 xl:px-0">
        <h2 className="text-4xl font-normal text-text-dim">Fun</h2>
        <p className="mt-16 text-[clamp(18px,2.5vw,32px)] font-normal leading-[1.5] text-text-primary">
          I&apos;m big on good food, art, and a bit of healthy competition like
          football, chess, Monopoly, you name it. Here are some highlights from
          my adventures.
        </p>
      </div>

      {/* Horizontally scrollable photo gallery */}
      <div
        ref={scrollRef}
        className="gallery-scroll mt-16 flex gap-0 overflow-x-auto cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {funPhotos.map((photo, i) => (
          <div
            key={i}
            className="group relative min-w-[300px] md:min-w-[500px] lg:min-w-[800px] aspect-[800/1067] flex-shrink-0 overflow-hidden"
          >
            <Image
              src={photo.src}
              alt={photo.caption}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              draggable={false}
            />
            {/* Caption overlay with fade-in on hover */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-20 md:p-10 md:pt-32 transition-opacity duration-500">
              <p className="text-lg font-bold leading-[1.3] text-text-primary md:text-2xl lg:text-4xl">
                {photo.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
