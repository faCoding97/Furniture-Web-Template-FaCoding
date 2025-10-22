"use client";
import { useEffect, useRef, useState } from "react";

type Slide = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  image: string;
  alt: string;
};

export default function CarouselClient({
  slides = [],
  interval = 5000,
}: {
  slides: Slide[];
  interval?: number;
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Auto-play effect
  useEffect(() => {
    if (prefersReducedMotion || isHovered || !isVisible || slides.length <= 1)
      return;

    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      scrollToSlide(nextIndex);
    }, interval);

    return () => clearInterval(timer);
  }, [
    currentIndex,
    isHovered,
    isVisible,
    prefersReducedMotion,
    interval,
    slides.length,
  ]);

  // Intersection Observer for visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.5 }
    );

    if (scrollerRef.current) {
      observer.observe(scrollerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSlide = (index: number) => {
    const element = scrollerRef.current;
    if (!element) return;

    element.scrollTo({
      left: index * element.clientWidth,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setCurrentIndex(index);
  };

  const handleScroll = () => {
    const element = scrollerRef.current;
    if (!element) return;

    const newIndex = Math.round(element.scrollLeft / element.clientWidth);
    if (newIndex !== currentIndex) {
      setCurrentIndex(newIndex);
    }
  };

  return (
    <div
      className="relative w-full h-full group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      {/* Main Carousel Container */}
      <div
        ref={scrollerRef}
        className="flex h-full w-full snap-x snap-mandatory overflow-hidden scroll-smooth"
        onScroll={handleScroll}
        aria-live="polite">
        {slides.map((slide, index) => (
          <article
            key={index}
            className="flex-shrink-0 w-full h-full snap-start relative"
            aria-roledescription="slide"
            aria-label={`Slide ${index + 1} of ${slides.length}`}>
            {/* Background Image */}
            <div className="absolute inset-0 bg-neutral-100">
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />

              {/* Overlay Gradient */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-6">
                <div className="max-w-2xl text-white space-y-6">
                  {/* Eyebrow */}
                  {slide.eyebrow && (
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold tracking-widest text-white/90 uppercase opacity-0 animate-fade-in-up [animation-delay:200ms] [animation-fill-mode:forwards]">
                        {slide.eyebrow}
                      </p>
                    </div>
                  )}

                  {/* Title */}
                  <div className="overflow-hidden">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight opacity-0 animate-fade-in-up [animation-delay:400ms] [animation-fill-mode:forwards]">
                      {slide.title}
                    </h1>
                  </div>

                  {/* Description */}
                  {slide.description && (
                    <div className="overflow-hidden">
                      <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl opacity-0 animate-fade-in-up [animation-delay:600ms] [animation-fill-mode:forwards]">
                        {slide.description}
                      </p>
                    </div>
                  )}

                  {/* Call to Action */}
                  {slide.primaryCta && (
                    <div className="overflow-hidden pt-4">
                      <div className="opacity-0 animate-fade-in-up [animation-delay:800ms] [animation-fill-mode:forwards]">
                        <a
                          href={slide.primaryCta.href}
                          className="inline-flex items-center px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                          {slide.primaryCta.label}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Navigation Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToSlide(index)}
              className={`flex items-center justify-center p-1 transition-all ${
                index === currentIndex ? "scale-125" : "scale-100"
              }`}
              aria-label={`Go to slide ${index + 1}`}>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-3 h-3 bg-white"
                    : "w-2 h-2 bg-white/60 hover:bg-white/80"
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* Progress Bar */}
      {slides.length > 1 &&
        !isHovered &&
        isVisible &&
        !prefersReducedMotion && (
          <div className="absolute top-0 left-0 w-full h-1 bg-white/20">
            <div
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{
                width: `${((currentIndex + 1) / slides.length) * 100}%`,
              }}
            />
          </div>
        )}
    </div>
  );
}
