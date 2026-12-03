import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import everest from "../assets/everest.jfif";
import machha from "../assets/machha.jfif";
import morning from "../assets/morning.jpg";
import my from "../assets/my.jpg";
import water from "../assets/water.jpg";

import CoverFlow from "./CoverFlow";

const images = [
  {
    src: everest,
    title: "The Himalayan Giant",
    location: "Discover the beauty of Everest",
  },
  {
    src: machha,
    title: "Golden Mountain",
    location: "Where mountains meet the sunset",
  },
  {
    src: morning,
    title: "Winter Silence",
    location: "Find peace in snowy landscapes",
  },
  {
    src: my,
    title: "My Himalayan Journey",
    location: "Every mountain tells a story",
  },
  {
    src: water,
    title: "Crystal Waters",
    location: "Peace beside the mountains",
  },
];

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen scroll-mt-16
        overflow-hidden bg-gradient-to-b
        from-[#12372A] to-[#0E2C21]
        text-white flex items-center pt-20"
    >
      {/* Background Decorations */}
      <div
        className="absolute top-10 -right-20
        w-[32rem] h-[32rem] rounded-full
        bg-[#B7E4A0]/10 blur-3xl"
      />

      <div
        className="absolute -bottom-40 -left-32
        w-[28rem] h-[28rem] rounded-full
        bg-[#F2C98A]/10 blur-3xl"
      />

      <div
        className="relative z-10 max-w-7xl w-full
        mx-auto px-6 lg:px-12 py-16
        grid grid-cols-1 lg:grid-cols-2
        gap-12 lg:gap-20 items-center"
      >
        {/* Left Content */}
        <div className="max-w-xl">
          <p
            className="text-[#B7E4A0] text-sm
            uppercase tracking-[3px] mb-5"
          >
            Discover the world
          </p>

          <h1
            className="font-serif text-5xl sm:text-6xl
            xl:text-7xl leading-[1.08] mb-7"
          >
            Discover beautiful
            <span className="block italic text-[#F2C98A]">
              places & moments.
            </span>
          </h1>

          <p
            className="text-white/70 text-lg
            leading-8 max-w-md mb-10"
          >
            Explore breathtaking destinations, find inspiration, and share your
            favorite moments with the world.
          </p>

          {/* Explore Button */}
          <a
            href="#explore"
            className="group inline-flex items-center gap-4
              bg-[#B7E4A0] text-[#12372A]
              pl-7 pr-2 py-2 rounded-full
              font-semibold shadow-lg shadow-black/20
              hover:bg-[#cdf0b9] transition-colors duration-300"
          >
            Explore destinations
            <span
              className="flex items-center justify-center
              w-10 h-10 rounded-full bg-[#12372A]
              text-[#B7E4A0] transition-transform
              duration-300 group-hover:translate-x-1"
            >
              <ArrowRight size={18} />
            </span>
          </a>

          <p className="mt-12 text-white/45 text-sm">Find your escape</p>
        </div>

        {/* Right Image Slider */}
        <div className="w-full min-w-0 relative">
          <CoverFlow
            images={images}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
