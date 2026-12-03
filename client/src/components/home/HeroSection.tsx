"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "../common/Container";

const slides = [
  {
    id: 1,
    subtitle: "NEW SEASON COLLECTION",
    badge: "NEW ARRIVALS",
    title: "Discover Your Own Style",
    description:
      "Explore our latest collection and find pieces that perfectly match your personality. Upgrade your wardrobe with timeless fashion.",
    buttonText: "Shop Collection",
    buttonLink: "/products",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=85",
    imageAlt: "New season fashion collection",
  },
  {
    id: 2,
    subtitle: "ELEVATE YOUR EVERYDAY",
    badge: "TRENDING NOW",
    title: "Style That Speaks For You",
    description:
      "Refresh your wardrobe with timeless essentials and modern designs. Discover fashion that makes every moment special.",
    buttonText: "Explore Products",
    buttonLink: "/products",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=85",
    imageAlt: "Elegant women's fashion collection",
  },
  {
    id: 3,
    subtitle: "SPECIAL COLLECTION",
    badge: "EXCLUSIVE PICKS",
    title: "Make Every Moment Stylish",
    description:
      "Find your favorite looks with our carefully selected collections. Experience comfort, quality and effortless style.",
    buttonText: "Discover More",
    buttonLink: "/categories",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=85",
    imageAlt: "Exclusive fashion shopping collection",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlide = slides[activeIndex];

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero_section">
      <Container>
        <div className="relative min-h-130 overflow-hidden md:min-h-155">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 768px) 100vw, 1440px"
              className="animate_zoom object-cover"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/45 to-black/10" />
          </div>

          {/* Hero Content */}
          <div className="hero_content min-h-130 justify-center px-6 py-16 text-white md:min-h-155 md:px-12 lg:px-20">
            <div key={activeSlide.id} className="max-w-2xl">
              {/* Badge */}
              <span className="badge badge_sale animate_fade_up mb-5">
                {activeSlide.badge}
              </span>

              {/* Subtitle */}
              <p className="text_overline animate_fade_up mb-4 text-white">
                {activeSlide.subtitle}
              </p>

              {/* Title */}
              <h1 className="hero_title animate_fade_up mb-6">
                {activeSlide.title}
              </h1>

              {/* Description */}
              <p className="hero_description animate_fade_up mb-8">
                {activeSlide.description}
              </p>

              {/* CTA Button */}
              <Link
                href={activeSlide.buttonLink}
                className="btn btn_accent animate_fade_up "
              >
                {activeSlide.buttonText}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* Slider */}
          <div className="absolute flex items-center justify-between left-0 right-0 bottom-1 md:bottom-2 z-10 px-5 md:px-10">
            {/* Slide Indicators */}
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-10 bg-white"
                      : "w-5 bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-row-reverse gap-3">
              {/* Slider Controls */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="icon_button border border-white/50 bg-black/20 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
                >
                  <ArrowLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="icon_button border border-white/50 bg-black/20 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
                >
                  <ArrowRight size={20} />
                </button>
              </div>

              {/* Slide Counter */}
              <div className="hidden md:flex justify-center items-center text-sm font-semibold tracking-widest text-white">
                <span>{String(activeIndex + 1).padStart(2, "0")}</span>

                <span className="mx-2 text-white/50">/</span>

                <span>{String(slides.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
