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
  ArrowUpRight,
} from "lucide-react";

import { programmes } from "@/constants/programmes";
import ProgrammeIcon from "@/components/shared/ProgrammeIcon";

export default function OurAreasOfFocus() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="our-areas-of-focus"
        aria-labelledby="areas-of-focus-title"
        className="relative overflow-hidden
          bg-[#F5F8F8] py-16 sm:py-20 lg:py-28"
      >
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute
            -right-40 -top-40 size-[450px]
            rounded-full border-[70px]
            border-[#1D7779]/[0.025]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute
            -bottom-40 -left-40 size-[400px]
            rounded-full border-[60px]
            border-[#123564]/[0.025]"
        />

        <div
          className="relative mx-auto max-w-[1440px]
            px-5 sm:px-10 lg:px-20 xl:px-24"
        >
          {/* Section introduction */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
            className="mx-auto max-w-[800px]
              text-center"
          >
            {/* Small section label */}
            <div
              className="mb-5 flex items-center
                justify-center gap-3"
            >
              <span
                aria-hidden="true"
                className="h-0.5 w-8
                  bg-[#1D7779]"
              />

              <span
                className="text-xs font-bold
                  uppercase tracking-[0.2em]
                  text-[#1D7779]"
              >
                What We Do
              </span>

              <span
                aria-hidden="true"
                className="h-0.5 w-8
                  bg-[#1D7779]"
              />
            </div>

            {/* Main heading */}
            <h2
              id="areas-of-focus-title"
              className="text-[32px] font-bold
                leading-[1.15] tracking-[-0.035em]
                text-[#123564] sm:text-4xl
                lg:text-[46px] xl:text-[52px]"
            >
              Creating a World Where
              <span className="block text-[#1D7779]">
                Every Child Belongs.
              </span>
            </h2>

            <p
              className="mx-auto mt-5 max-w-[650px]
                text-base leading-relaxed
                text-slate-600 sm:text-[17px]"
            >
              Our areas of focus are guided by our
              commitment to education, inclusion,
              dignity and community development,
              ensuring that every child has the
              opportunity to reach their full potential.
            </p>
          </motion.div>

          {/* Programme cards */}
          <div
            className="mt-10 grid grid-cols-1
              gap-6 sm:mt-14 sm:grid-cols-2
              lg:grid-cols-3 lg:gap-7"
          >
            {programmes.map((programme, index) => {
              return (
                <motion.article
                  key={programme.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 30 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.12,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: reduceMotion
                      ? 0
                      : (index % 3) * 0.1,
                    ease: "easeOut",
                  }}
                  className="group flex h-full
                    flex-col overflow-hidden
                    rounded-xl border
                    border-slate-200/80
                    bg-white shadow-sm
                    transition-shadow duration-300
                    hover:shadow-xl
                    hover:shadow-[#123564]/[0.08]"
                >
                  {/* Programme image */}
                  <div
                    className="relative aspect-[16/10]
                      overflow-hidden bg-slate-200"
                  >
                    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-[#1D7779]">{programme.shortTitle}</div>
                    <Image
                      src={programme.image}
                      alt={programme.imageAlt}
                      fill
                      sizes="(max-width: 639px) 100vw,
                        (max-width: 1023px) 50vw,
                        33vw"
                      className="object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                        motion-reduce:transform-none"
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = "none"; }}
                    />

                    {/* Image overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0
                        bg-gradient-to-t
                        from-[#071d36]/35
                        to-transparent"
                    />
                  </div>

                  {/* Card content */}
                  <div
                    className="relative flex flex-1
                      flex-col px-6 pb-6 pt-9
                      sm:px-7 sm:pb-7"
                  >
                    {/* Floating programme icon */}
                    <div
                      style={{
                        color: programme.color,
                        backgroundColor:
                          programme.background,
                      }}
                      className="absolute -top-7 left-6
                        flex size-14 items-center
                        justify-center rounded-xl
                        border-4 border-white
                        shadow-sm transition-transform
                        duration-300
                        group-hover:-translate-y-1
                        motion-reduce:transform-none
                        sm:left-7"
                    >
                      <ProgrammeIcon
                        name={programme.icon}
                        size={27}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Programme title */}
                    <h3
                      className="text-[20px] font-bold
                        leading-snug tracking-tight
                        text-[#123564]
                        transition-colors
                        group-hover:text-[#1D7779]"
                    >
                      {programme.title}
                    </h3>

                    {/* Programme description */}
                    <p
                      className="mt-3 flex-1
                        text-sm leading-[1.85]
                        text-slate-600
                        sm:text-[15px]"
                    >
                      {programme.description}
                    </p>

                    {/* Programme link */}
                    <div
                      className="mt-6 border-t
                        border-slate-100 pt-4"
                    >
                      <Link
                        href={programme.href}
                        aria-label={`Learn more about ${programme.title}`}
                        className="flex min-h-11
                          items-center justify-between
                          gap-3 text-sm font-semibold
                          text-[#1D7779]
                          transition-colors
                          hover:text-[#123564]"
                      >
                        Learn More

                        <span
                          className="flex size-9
                            items-center justify-center
                            rounded-full
                            bg-[#1D7779]/10
                            transition-all duration-300
                            group-hover:bg-[#1D7779]
                            group-hover:text-white"
                        >
                          <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                            className="transition-transform
                              duration-300
                              group-hover:rotate-6
                              motion-reduce:transform-none"
                          />
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Explore programmes button */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 flex justify-center
              sm:mt-14"
          >
            <Link
              href="/our-work"
              className="group inline-flex min-h-[54px]
                w-full items-center justify-center
                gap-3 rounded-md bg-[#123564]
                px-8 py-4 text-sm font-semibold
                text-white transition-colors
                duration-300 hover:bg-[#1D7779]
                sm:w-auto"
            >
              Explore Our Work

              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform
                  group-hover:translate-x-1
                  motion-reduce:transform-none"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
