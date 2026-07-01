import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HERO_IMAGES } from "@/assets/images";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const SLIDES = [
  {
    image: HERO_IMAGES.slide1,
    tagline: "Volcanoes National Park",
  },
  {
    image: HERO_IMAGES.slide2,
    tagline: "Africa's Golden Heartland",
  },
  {
    image: HERO_IMAGES.slide3,
    tagline: "Kigali - The Pearl of Africa",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    "Hello TerraMove Tours, I would like to book a tour. Please share available options and dates.",
  );

  return (
    <section className="relative h-screen min-h-[600px] max-h-[1000px] flex items-center overflow-hidden">
      {/* Background slides */}
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1500",
            current === index ? "opacity-100" : "opacity-0",
          )}
        >
          <img
            src={slide.image}
            alt={slide.tagline}
            className="w-full h-full object-cover"
            loading={index === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          className="w-full fill-white"
          preserveAspectRatio="none"
        >
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="max-w-3xl">
          {/* Slide location label */}
          <div
            className={cn(
              "inline-flex items-center gap-2 mb-6 transition-all duration-700",
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            )}
            style={{ transitionDelay: "100ms" }}
          >
            <span className="w-6 h-px bg-gold-400" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {SLIDES[current].tagline}
            </span>
          </div>

          {/* Main headline */}
          <h1
            className={cn(
              "font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6 transition-all duration-700",
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
            style={{ transitionDelay: "250ms" }}
          >
            Experience Rwanda{" "}
            <span className="italic text-gold-400">Like Never</span>
            <br />
            Before
          </h1>

          {/* Subheadline */}
          <p
            className={cn(
              "font-body text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-10 transition-all duration-700",
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
            style={{ transitionDelay: "400ms" }}
          >
            Authentic, curated travel experiences across Rwanda. From gorilla
            trekking to city exploration — journeys that are seamless, safe, and
            unforgettable.
          </p>

          {/* CTA Buttons */}
          <div
            className={cn(
              "flex flex-col sm:flex-row gap-4 transition-all duration-700",
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
            style={{ transitionDelay: "550ms" }}
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button
                variant="gold"
                size="xl"
                className="gap-2 w-full sm:w-auto"
              >
                Book Your Tour
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <Link to="/experiences">
              <Button
                variant="outline-white"
                size="xl"
                className="gap-2 w-full sm:w-auto"
              >
                <Play className="w-4 h-4" />
                Explore Experiences
              </Button>
            </Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div
          className={cn(
            "flex gap-2 mt-12 transition-all duration-700",
            loaded ? "opacity-100" : "opacity-0",
          )}
          style={{ transitionDelay: "700ms" }}
        >
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={cn(
                "h-1 rounded-full transition-all duration-500 cursor-pointer",
                current === index
                  ? "w-8 bg-gold-400"
                  : "w-4 bg-white/40 hover:bg-white/60",
              )}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
