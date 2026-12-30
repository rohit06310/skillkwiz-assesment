"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CarouselSlide {
  title: string;
  description: string;
  backgroundImage: string;
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides: CarouselSlide[] = [
    {
      title: "Assessments in Secure Centers",
      description:
        "Proctored, content-aware testing centers with multi-layered biometric and identity verification for complete integrity.",
      backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    },
    {
      title: "Verified Identity, Trusted Results",
      description:
        "Candidates are authenticated through government-issued IDs and facial recognition before and throughout every assessment.",
      backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    },
    {
      title: "Pick the Right Talent, Faster",
      description:
        "Eliminate guesswork and lengthy technical interviews with authenticated skill reports you can trust.",
      backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    },
    {
      title: "Comprehensive Skill Library",
      description:
        "Access standardized assessments covering technical, professional, and soft skills tailored to your hiring needs.",
      backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    },
  ];

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(
      () => setCurrentSlide((prev) => (prev + 1) % slides.length),
      6000
    );
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const slide = slides[currentSlide];

  return (
    <section
      aria-label="Featured SkillKwiz banners"
      className="w-full"
    >
      <div
        className="relative isolate min-h-[520px] overflow-hidden bg-[#082c59] shadow-xl sm:min-h-[560px] lg:min-h-[600px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
      >
        <Image
          key={slide.backgroundImage}
          src={slide.backgroundImage}
          alt=""
          fill
          priority={currentSlide === 0}
          sizes="100vw"
          className="object-cover object-center motion-safe:animate-[banner-in_700ms_ease-out]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061b3d]/90 via-[#061b3d]/65 to-[#061b3d]/20" />
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center pt-20 sm:min-h-[560px] lg:min-h-[600px]">
          <div
            key={slide.title}
            className="max-w-2xl px-7 pb-14 pt-6 text-white motion-safe:animate-[banner-copy-in_500ms_ease-out] sm:px-12 lg:px-16"
            aria-live="polite"
          >
            <h1 className="max-w-xl text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">
              {slide.description}
            </p>
            <Link
              href="/services"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#f73e5d] px-8 font-semibold text-white transition-colors hover:bg-[#dc2949] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-3 text-[#00418d] shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-3 text-[#00418d] shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                index === currentSlide ? "w-9 bg-[#f73e5d]" : "w-3 bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
