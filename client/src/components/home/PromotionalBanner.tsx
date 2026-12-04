"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/Container";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

const promotionalSlides = [
  {
    id: 1,
    label: "NEW SEASON COLLECTION",
    title: "Discover Your",
    highlight: "Signature Style.",
    description:
      "Explore our latest collection of carefully selected fashion pieces. Find the perfect style that makes every moment special.",
    buttonText: "Shop Collection",
    href: "/shop",
    note: "Find something you love.",
    trustText: "CURATED FOR YOUR STYLE",
    badgeTop: "EXPLORE",
    badgeMain: "NEW",
    badgeBottom: "COLLECTION",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=85",
    imageAlt: "Women exploring a fashionable clothing collection",
  },
  {
    id: 2,
    label: "TRENDING COLLECTION",
    title: "Find Your",
    highlight: "Everyday Essentials.",
    description:
      "Discover versatile fashion pieces that bring comfort, confidence and timeless style to your everyday wardrobe.",
    buttonText: "Explore Trends",
    href: "/shop",
    note: "Made for your everyday style.",
    trustText: "FASHION THAT FEELS RIGHT",
    badgeTop: "TRENDING",
    badgeMain: "HOT",
    badgeBottom: "PICKS",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=85",
    imageAlt: "Modern fashion model wearing a stylish outfit",
  },
  {
    id: 3,
    label: "STYLE YOUR WAY",
    title: "Make Every",
    highlight: "Moment Special.",
    description:
      "Refresh your wardrobe with thoughtfully selected styles. Find pieces that express your personality.",
    buttonText: "Discover More",
    href: "/shop",
    note: "Your style, your statement.",
    trustText: "MADE FOR YOUR STYLE",
    badgeTop: "EXPLORE",
    badgeMain: "STYLE",
    badgeBottom: "YOUR WAY",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&q=85",
    imageAlt: "Fashion editorial showcasing a modern outfit",
  },
];

export default function PromotionalBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = promotionalSlides[activeIndex];

  const showNextSlide = () => {
    setActiveIndex((current) =>
      current === promotionalSlides.length - 1 ? 0 : current + 1,
    );
  };

  const showPreviousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? promotionalSlides.length - 1 : current - 1,
    );
  };

  const showSlide = (index: number) => {
    setActiveIndex(index);
  };

  // Automatically change slide every 4 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        current === promotionalSlides.length - 1 ? 0 : current + 1,
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="offer_section">
      <Container>
        <div
          className="offer_slider"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          aria-label="Promotional collections"
        >
          <div className="offer_content" key={activeSlide.id}>
            {/* Promotional Content */}
            <div className="offer_main">
              <span className="offer_label">
                <Sparkles size={15} />
                {activeSlide.label}
              </span>

              <h2 className="offer_title">
                {activeSlide.title}
                <span>{activeSlide.highlight}</span>
              </h2>

              <p className="offer_description">{activeSlide.description}</p>

              <div className="offer_actions">
                <Link href={activeSlide.href} className="btn btn_primary">
                  {activeSlide.buttonText}
                  <ArrowRight size={18} />
                </Link>

                <span className="offer_note">{activeSlide.note}</span>
              </div>

              <div className="offer_trust">
                <span>{String(activeSlide.id).padStart(2, "0")}</span>
                <span className="offer_trust_line" />
                <span>{activeSlide.trustText}</span>
              </div>
            </div>

            {/* Promotional Image */}
            <div className="offer_visual">
              <Image
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 767px) 100vw, 50vw"
                className="offer_image"
              />

              <div className="offer_image_badge">
                <span>{activeSlide.badgeTop}</span>
                <strong>{activeSlide.badgeMain}</strong>
                <span>{activeSlide.badgeBottom}</span>
              </div>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="offer_controls">
            <div className="offer_pagination">
              <span className="offer_counter">
                {String(activeIndex + 1).padStart(2, "0")}
                <span>/</span>
                {String(promotionalSlides.length).padStart(2, "0")}
              </span>

              <div className="offer_dots">
                {promotionalSlides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`offer_dot ${
                      activeIndex === index ? "is_active" : ""
                    }`}
                    onClick={() => showSlide(index)}
                    aria-label={`Go to promotional slide ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                  />
                ))}
              </div>
            </div>

            <div className="offer_arrows">
              <button
                type="button"
                className="offer_arrow"
                onClick={showPreviousSlide}
                aria-label="Previous promotional slide"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                type="button"
                className="offer_arrow"
                onClick={showNextSlide}
                aria-label="Next promotional slide"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
