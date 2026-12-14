"use client";

import Image from "next/image";
import Link from "next/link";

import {
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";

import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  HeartHandshake,
  GraduationCap,
} from "lucide-react";

const foundationDetails = [
  {
    icon: BadgeCheck,
    title: "Registered Foundation",
    description: "RDB/FDN/018/2026",
  },
  {
    icon: MapPin,
    title: "Rooted in Rwanda",
    description: "Nationwide mission and vision",
  },
  {
    icon: GraduationCap,
    title: "Inclusive Education",
    description: "Learning opportunities for every child",
  },
  {
    icon: HeartHandshake,
    title: "Community Empowerment",
    description: "Promoting dignity and equal opportunities",
  },
];

export default function WhoWeAre() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="who-we-are"
        aria-labelledby="who-we-are-title"
        className="relative overflow-hidden bg-white
          py-16 sm:py-20 lg:py-28"
      >
        <div
          className="mx-auto max-w-[1440px]
            px-6 sm:px-10 lg:px-20 xl:px-24"
        >
          <div
            className="grid grid-cols-1 items-center
              gap-12 lg:grid-cols-2 lg:gap-16
              xl:gap-24"
          >
            {/* Left: Foundation image */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: -35 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="relative pb-10 pr-4
                sm:pb-12 sm:pr-8"
            >
              {/* Decorative background */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0
                  h-3/4 w-3/4 rounded-2xl
                  bg-[#1D7779]/10"
              />

              {/* Main image */}
              <div
                className="group relative aspect-[4/4.5]
                  overflow-hidden rounded-2xl
                  bg-[#E8F1F1] sm:aspect-[4/4.4]"
              >
                <Image
                  src="/images/about/who.webp"
                  alt="AI-generated illustration representing Raphanelle Foundation’s inclusive mission"
                  fill
                  sizes="(max-width: 1023px) 100vw, 45vw"
                  className="object-cover object-[52%_center]
                    transition-transform duration-700
                    group-hover:scale-105
                    motion-reduce:transform-none"
                  loading="lazy"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0
                    bg-gradient-to-t
                    from-[#123564]/20
                    to-transparent"
                />
              </div>

              {/* Floating establishment card */}
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.25,
                }}
                className="absolute bottom-0 right-0
                  w-[200px] rounded-xl bg-[#123564]
                  p-5 text-white shadow-xl
                  sm:w-[250px] sm:p-7"
              >
                <div
                  className="mb-3 flex size-10
                    items-center justify-center
                    rounded-lg bg-white/10"
                >
                  <HeartHandshake
                    size={23}
                    className="text-[#F5D77B]"
                    aria-hidden="true"
                  />
                </div>

                <p
                  className="text-4xl font-bold
                    tracking-tight sm:text-5xl"
                >
                  2026
                </p>

                <p
                  className="mt-1 text-sm
                    font-semibold text-white"
                >
                  Year Established
                </p>

                <p
                  className="mt-2 text-xs
                    leading-relaxed text-white/75
                    sm:text-sm"
                >
                  Building a more inclusive future.
                </p>
              </motion.div>
            </motion.div>

            {/* Right: Foundation information */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="relative"
            >
              {/* Section label */}
              <div
                className="mb-5 flex items-center
                  gap-3"
              >
                <span
                  aria-hidden="true"
                  className="h-0.5 w-10 bg-[#1D7779]"
                />

                <span
                  className="text-xs font-bold
                    uppercase tracking-[0.2em]
                    text-[#1D7779]"
                >
                  Who We Are
                </span>
              </div>

              {/* Section heading */}
              <h2
                id="who-we-are-title"
                className="text-[34px] font-bold
                  leading-[1.15] tracking-[-0.035em]
                  text-[#123564] sm:text-4xl
                  lg:text-[44px] xl:text-[52px]"
              >
                Creating Opportunities.
                <span className="block text-[#1D7779]">
                  Changing Futures.
                </span>
              </h2>

              {/* Foundation description */}
              <div
                className="mt-6 space-y-4 text-base
                  leading-[1.85] text-slate-600
                  sm:text-[17px]"
              >
                <p>
                  Raphanelle Foundation is a Rwandan
                  foundation founded by Nyinawumuntu
                  Raphanelle. We exist to open doors
                  for children and young people whose
                  circumstances might otherwise limit
                  their future, through education,
                  health awareness and inclusion.
                </p>

                <p>
                  Inspired by our founder&apos;s personal
                  journey, we believe that every child
                  deserves the opportunity to learn,
                  participate and thrive with dignity,
                  regardless of their abilities or
                  circumstances.
                </p>

                <p>
                  Our commitment is to advance inclusive
                  education, empower communities and
                  help build a Rwanda where disability
                  never defines a child&apos;s future.
                </p>
              </div>

              {/* Foundation details */}
              <div
                className="mt-8 grid grid-cols-1 gap-x-5
                  gap-y-6 border-t border-slate-200
                  pt-7 sm:grid-cols-2"
              >
                {foundationDetails.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 15 }
                      }
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                      }}
                      className="group flex items-start
                        gap-3"
                    >
                      <div
                        className="flex size-12 shrink-0
                          items-center justify-center
                          rounded-xl bg-[#1D7779]/10
                          text-[#1D7779]
                          transition-colors duration-300
                          group-hover:bg-[#1D7779]
                          group-hover:text-white"
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 pt-0.5">
                        <h3
                          className="text-sm font-bold
                            leading-snug text-[#123564]"
                        >
                          {item.title}
                        </h3>

                        <p
                          className="mt-1 text-xs
                            leading-relaxed text-slate-600
                            sm:text-sm"
                        >
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Call to action */}
              <div
                className="mt-9 flex flex-col
                  items-start gap-5 sm:flex-row
                  sm:items-center"
              >
                <motion.div
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -3 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.98 }
                  }
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/about"
                    className="group inline-flex
                      min-h-[54px] w-full items-center
                      justify-center gap-3 rounded-md
                      bg-[#123564] px-7 py-4
                      text-sm font-semibold text-white
                      transition-colors duration-300
                      hover:bg-[#1D7779] sm:w-auto"
                  >
                    More About Us

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform
                        group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>

                <Link
                  href="/about/founder"
                  className="group inline-flex
                    min-h-11 items-center gap-2
                    text-sm font-semibold text-[#1D7779]
                    hover:underline"
                >
                  Discover Our Story

                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform
                      group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
