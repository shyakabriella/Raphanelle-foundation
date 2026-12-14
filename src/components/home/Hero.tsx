"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  GraduationCap,
  HeartHandshake,
  Users,
} from "lucide-react";

const slides = [
  {
    id: 1,
    label: "Education & Learning Support",
    title: "Every Child Deserves a Chance to Thrive.",
    highlight: "Chance to Thrive.",
    description:
      "Creating educational opportunities that enable every child to learn, grow and reach their full potential.",
    image: "/images/hero/1.webp",
    imageAlt: "AI-generated illustration for the foundation’s education theme",
    imagePosition: "object-[64%_center]",
    primaryButton: "Explore Our Work",
    primaryHref: "/our-work/education",
  },
  {
    id: 2,
    label: "Inclusion & Empowerment",
    title: "Different Abilities. Equal Dreams.",
    highlight: "Equal Dreams.",
    description:
      "Building a future where disability never defines a child's potential or limits their opportunities.",
    image: "/images/hero/2.webp",
    imageAlt: "AI-generated illustration for the disability inclusion theme",
    imagePosition: "object-[64%_center]",
    primaryButton: "Discover Our Mission",
    primaryHref: "/about/mission",
  },
  {
    id: 3,
    label: "Health Awareness & Prevention",
    title: "Healthier Children. Brighter Futures.",
    highlight: "Brighter Futures.",
    description:
      "Promoting health awareness and helping families understand the importance of prevention and early access to appropriate healthcare.",
    image: "/images/hero/3.webp",
    imageAlt: "AI-generated illustration for the health awareness theme",
    imagePosition: "object-[64%_center]",
    primaryButton: "Learn More",
    primaryHref: "/our-work/health",
  },
  {
    id: 4,
    label: "Family & Community Support",
    title: "Together, We Can Change the Future.",
    highlight: "Change the Future.",
    description: "Empowering families and communities to help every child learn, participate and thrive with dignity.",
    image: "/images/hero/4.webp",
    imageAlt: "AI-generated illustration for the family and community support theme",
    imagePosition: "object-[64%_center]",
    primaryButton: "Get Involved",
    primaryHref: "/get-involved",
  },
];

const features = [
  {
    title: "Inclusive Education",
    description: "Learning without barriers",
    icon: GraduationCap,
    href: "/our-work/education",
  },
  {
    title: "Equal Opportunities",
    description: "Dignity for every child",
    icon: HeartHandshake,
    href: "/our-work/inclusion",
  },
  {
    title: "Community Support",
    description: "Growing stronger together",
    icon: Users,
    href: "/our-work/community",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  const reduceMotion = useReducedMotion();

  const slide = slides[activeIndex];

  const isPlaying =
    !paused &&
    !hovered &&
    !focused &&
    !reduceMotion &&
    pageVisible;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex(
        (current) => (current + 1) % slides.length
      );
    }, 7000);

    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex]);

  useEffect(() => {
    const handleVisibility = () => {
      setPageVisible(!document.hidden);
    };

    handleVisibility();

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () =>
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
  }, []);

  const nextSlide = () => {
    setActiveIndex(
      (current) => (current + 1) % slides.length
    );
  };

  const previousSlide = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + slides.length) % slides.length
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Raphanelle Foundation introduction"
        aria-roledescription="carousel"
        className="relative w-full overflow-hidden"
      >
        <div
          className="relative isolate flex
            min-h-[620px] items-center
            overflow-hidden bg-[#123564]
            sm:min-h-[650px]
            lg:min-h-[700px]
            xl:min-h-[740px]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setFocused(false);
            }
          }}
        >
          {/* Background image */}
          <AnimatePresence initial={false}>
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
              }}
              className="absolute inset-0 -z-20"
            >
              <motion.div
                initial={{ scale: 1 }}
                animate={{
                  scale: reduceMotion ? 1 : 1.07,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 9,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={activeIndex === 0}
                  sizes="100vw"
                  className={`object-cover ${slide.imagePosition}`}
                  loading={activeIndex === 0 ? "eager" : "lazy"}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Dark gradient overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10
              bg-gradient-to-r
              from-[#071d36]/95
              via-[#071d36]/75
              to-[#071d36]/25"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10
              bg-gradient-to-t
              from-[#071d36]/70
              via-transparent
              to-transparent
              lg:from-[#071d36]/30"
          />

          {/* Hero content */}
          <div
            className="relative mx-auto w-full
              max-w-[1440px] px-6 pb-32 pt-16
              sm:px-10 lg:px-20 xl:px-24"
          >
            <div
              aria-live={isPlaying ? "off" : "polite"}
              className="max-w-[850px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={slide.id}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 24 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -12 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${activeIndex + 1} of ${slides.length}`}
                >
                  {/* Small heading */}
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mb-6 flex items-center
                      gap-3"
                  >
                    <span
                      className="h-[2px] w-8 shrink-0
                        bg-[#D6AE42] sm:w-12"
                    />

                    <span
                      className="text-[11px] font-semibold
                        uppercase tracking-[0.18em]
                        text-[#F5D77B] sm:text-xs"
                    >
                      {slide.label}
                    </span>
                  </motion.div>

                  {/* Main heading */}
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1,
                    }}
                    className="text-[38px] font-bold
                      leading-[1.12] tracking-[-0.035em]
                      text-white sm:text-5xl
                      md:text-6xl lg:text-[68px]
                      xl:text-[76px]"
                  >
                    {slide.title.replace(
                      slide.highlight,
                      ""
                    )}

                    <span className="text-[#F5D77B]">
                      {slide.highlight}
                    </span>
                  </motion.h1>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2,
                    }}
                    className="mt-6 max-w-[630px]
                      text-base leading-relaxed
                      text-white/90 sm:text-lg
                      lg:text-xl"
                  >
                    {slide.description}
                  </motion.p>

                  {/* Action buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3,
                    }}
                    className="mt-9 flex flex-col
                      gap-3 sm:flex-row sm:gap-4"
                  >
                    <Link
                      href={slide.primaryHref}
                      className="group inline-flex
                        min-h-[54px] items-center
                        justify-center gap-3 rounded-md
                        bg-[#D6AE42] px-7 py-4
                        text-sm font-semibold
                        text-[#071d36]
                        transition-all duration-300
                        hover:bg-[#F5D77B]"
                    >
                      <Heart
                        size={18}
                        aria-hidden="true"
                      />

                      {slide.primaryButton}

                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform
                          group-hover:translate-x-1"
                      />
                    </Link>


                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Slider controls */}
          <div
            className="absolute bottom-7 left-0
              right-0 sm:bottom-10"
          >
            <div
              className="mx-auto flex max-w-[1440px]
                items-center justify-between gap-4
                px-6 sm:px-10 lg:px-20 xl:px-24"
            >
              {/* Slide indicators */}
              <div className="flex items-center gap-2">
                {slides.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={
                      index === activeIndex
                        ? "true"
                        : undefined
                    }
                    onClick={() => setActiveIndex(index)}
                    className="flex h-11 items-center
                      justify-center"
                  >
                    <span
                      className={`block h-[4px]
                        rounded-full transition-all
                        duration-300 ${
                          index === activeIndex
                            ? "w-10 bg-[#D6AE42]"
                            : "w-5 bg-white/50 hover:bg-white"
                        }`}
                    />
                  </button>
                ))}

                <span
                  className="ml-2 hidden text-xs
                    font-medium text-white/80
                    sm:inline"
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                  {" / "}
                  {String(slides.length).padStart(2, "0")}
                </span>
              </div>

              {/* Previous, pause and next */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label="Previous slide"
                  className="flex size-11 items-center
                    justify-center rounded-full
                    border border-white/40
                    text-white transition-colors
                    hover:bg-white hover:text-[#123564]"
                >
                  <ChevronLeft size={22} />
                </button>

                {!reduceMotion && (
                  <button
                    type="button"
                    onClick={() => setPaused(!paused)}
                    aria-label={
                      paused
                        ? "Enable automatic slideshow"
                        : "Pause automatic slideshow"
                    }
                    className="flex size-11 items-center
                      justify-center rounded-full
                      border border-white/40
                      text-white transition-colors
                      hover:bg-white
                      hover:text-[#123564]"
                  >
                    {paused ? (
                      <Play size={16} />
                    ) : (
                      <Pause size={16} />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="flex size-11 items-center
                    justify-center rounded-full
                    border border-white/40
                    text-white transition-colors
                    hover:bg-white hover:text-[#123564]"
                >
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
          </div>

          {/* Progress line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0
              h-[3px] w-full bg-white/15"
          >
            {isPlaying && (
              <motion.div
                key={activeIndex}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 7,
                  ease: "linear",
                }}
                className="h-full w-full origin-left
                  bg-[#D6AE42]"
              />
            )}
          </div>
        </div>

        {/* Foundation focus strip */}
        <div
          className="border-b border-slate-200
            bg-[#F5F8F8]"
        >
          <div
            className="mx-auto grid max-w-[1440px]
              grid-cols-1 divide-y divide-slate-200
              px-6 sm:px-10
              md:grid-cols-3 md:divide-x md:divide-y-0
              lg:px-20 xl:px-24"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                >
                  <Link
                    href={feature.href}
                    className="group flex items-center
                      gap-4 py-6 md:px-5 lg:px-8
                      lg:py-8"
                  >
                    <div
                      className="flex size-12 shrink-0
                        items-center justify-center
                        rounded-lg bg-[#1D7779]/10
                        text-[#1D7779]
                        transition-colors duration-300
                        group-hover:bg-[#1D7779]
                        group-hover:text-white
                        lg:size-14"
                    >
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2
                        className="text-sm font-bold
                          text-[#123564] lg:text-base"
                      >
                        {feature.title}
                      </h2>

                      <p
                        className="mt-1 text-xs
                          leading-relaxed
                          text-slate-600 lg:text-sm"
                      >
                        {feature.description}
                      </p>
                    </div>

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-[#1D7779]
                        transition-transform
                        group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
