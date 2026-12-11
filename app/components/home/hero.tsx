import { imageAttributes } from "../../image-attributes";
import { Link } from "react-router";
import { Button } from "~/ui/button";

export function Hero() {
  return (
    <section className="relative w-full min-h-screen pt-24 flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          {...imageAttributes("/other/home-hero.webp")}
          src="/other/home-hero.webp"
          alt="Rome Ottoman"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-regular text-[#3A3935] mb-6 leading-tight [text-shadow:_4px_4px_8px_rgba(255,255,255,1),_-4px_-4px_8px_rgba(255,255,255,1),_4px_-4px_8px_rgba(255,255,255,1),_-4px_4px_8px_rgba(255,255,255,1),_0_0_60px_rgba(255,255,255,1),_0_0_100px_rgba(255,255,255,0.9),_0_0_140px_rgba(255,255,255,0.8)]">
          Optimal form <br/> meets exquisite
            <br />
            <span className="text-[#3A3935] font-bold italic">design:</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-[#3A3935] mb-8 leading-relaxed max-w-md [text-shadow:_4px_4px_8px_rgba(255,255,255,1),_-4px_-4px_8px_rgba(255,255,255,1),_4px_-4px_8px_rgba(255,255,255,1),_-4px_4px_8px_rgba(255,255,255,1),_0_0_60px_rgba(255,255,255,1),_0_0_100px_rgba(255,255,255,0.9),_0_0_140px_rgba(255,255,255,0.8)]">
            Discover a curated collection of furniture that brings calm, elegance, and purpose to your space.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <Link to="/catalog">
              <Button variant="secondary" size="md">
                Explore Collection
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="primary" size="md">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

