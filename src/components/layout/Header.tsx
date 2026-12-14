"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import FoundationLogo from "@/components/shared/FoundationLogo";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  MotionConfig,
} from "motion/react";

import {
  Menu,
  X,
  ChevronDown,
  Mail,
  MapPin,
  Heart,
  ArrowUpRight,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/about",
    children: [
      { name: "Who We Are", href: "/about" },
      { name: "Founder's Story", href: "/about/founder" },
      { name: "Mission & Vision", href: "/about/mission" },
      { name: "Our Leadership", href: "/about/leadership" },
      { name: "Governance", href: "/about/governance" },
    ],
  },
  {
    name: "Our Work",
    href: "/our-work",
    children: [
      {
        name: "Inclusive Education",
        href: "/our-work/education",
      },
      {
        name: "Health Awareness",
        href: "/our-work/health",
      },
      {
        name: "Disability Inclusion",
        href: "/our-work/inclusion",
      },
      {
        name: "Inclusive Education",
        href: "/our-work/inclusive-education",
      },
      {
        name: "Child Protection",
        href: "/our-work/child-protection",
      },
      {
        name: "Community Support",
        href: "/our-work/community",
      },
    ],
  },
  {
    name: "Projects",
    href: "/projects",
    children: [
      { name: "All Projects", href: "/projects" },
      { name: "St. Lucas Children Hope Academy", href: "/projects/st-lucas-children-hope-academy" },
      { name: "Educational Approach", href: "/projects/st-lucas-children-hope-academy/education" },
      { name: "Proposed Infrastructure", href: "/projects/st-lucas-children-hope-academy/infrastructure" },
      { name: "Development & Progress", href: "/projects/st-lucas-children-hope-academy/progress" },
      { name: "Support This Project", href: "/projects/st-lucas-children-hope-academy/support" },
    ],
  },
  {
    name: "Get Involved",
    href: "/get-involved",
    children: [
      { name: "Overview", href: "/get-involved" },
      { name: "Make a Donation", href: "/donate" },
      {
        name: "Become a Volunteer",
        href: "/get-involved/volunteer",
      },
      {
        name: "Become a Partner",
        href: "/get-involved/partner",
      },
      { name: "Support Our Work", href: "/donate" },
      { name: "Support a Project", href: "/get-involved/support-project" },
      { name: "Fundraise for Us", href: "/get-involved/fundraise" },
      { name: "Other Ways to Give", href: "/get-involved/ways-to-give" },
    ],
  },
  { name: "News", href: "/news", children: [
    { name: "All News & Stories", href: "/news" },
    { name: "Announcements", href: "/news/announcements" },
    { name: "Project Updates", href: "/news/project-updates" },
    { name: "Stories & Articles", href: "/news/stories" },
    { name: "Events", href: "/news/events" },
    { name: "Photo Gallery", href: "/news/gallery" },
    { name: "Video Gallery", href: "/news/videos" },
    { name: "Press & Media", href: "/news/media" },
  ] },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] =
    useState<string | null>(null);
  const [desktopDropdown, setDesktopDropdown] =
    useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setDesktopDropdown(null);
        setMobileDropdown(null);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, []);

  const isActive = (href: string) => {
    return href === "/"
      ? pathname === "/"
      : pathname === href ||
          pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setMobileOpen(false);
    setDesktopDropdown(null);
    setMobileDropdown(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-50 w-full bg-white
          transition-shadow duration-300 ${
            scrolled
              ? "shadow-lg shadow-slate-900/5"
              : "border-b border-slate-100"
          }`}
      >
        {/* Top contact bar */}
        <div className="hidden bg-[#123564] text-white md:block">
          <div className="mx-auto flex max-w-[1440px]
            items-center justify-between px-6 py-2.5">

            <a
              href="mailto:raphanellek@gmail.com"
              className="flex items-center gap-2 text-xs
                transition-colors hover:text-[#D6AE42]"
            >
              <Mail size={14} />
              raphanellek@gmail.com
            </a>

            <div className="flex items-center gap-6 text-xs">
              <span className="flex items-center gap-2">
                <MapPin size={14} />
                Kigali, Rwanda
              </span>

              <span className="border-l border-white/20 pl-6">
                Different Abilities, Equal Dreams
              </span>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="mx-auto max-w-[1440px] px-4
          sm:px-6 lg:px-8">

          <div className={`flex items-center justify-between
            gap-4 transition-all duration-300 ${
              scrolled ? "min-h-[76px]" : "min-h-[92px]"
            }`}>

            {/* Foundation logo */}
            <div className="min-w-0 shrink-0 text-[#123564]"><FoundationLogo/></div>

            {/* Desktop navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-5 xl:flex"
            >
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative py-6"
                  onMouseEnter={() =>
                    setDesktopDropdown(item.name)
                  }
                  onMouseLeave={() =>
                    setDesktopDropdown(null)
                  }
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget
                      )
                    ) {
                      setDesktopDropdown(null);
                    }
                  }}
                >
                  <div className="relative flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={
                        pathname === item.href
                          ? "page"
                          : undefined
                      }
                      className={`whitespace-nowrap text-sm
                        font-medium transition-colors
                        hover:text-[#1D7779] ${
                          isActive(item.href)
                            ? "text-[#1D7779]"
                            : "text-slate-700"
                        }`}
                    >
                      {item.name}
                    </Link>

                    {item.children && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.name} menu`}
                        aria-expanded={
                          desktopDropdown === item.name
                        }
                        onClick={() =>
                          setDesktopDropdown(
                            desktopDropdown === item.name
                              ? null
                              : item.name
                          )
                        }
                        className="rounded p-1 text-slate-600
                          hover:bg-slate-100"
                      >
                        <motion.span
                          className="block"
                          animate={{
                            rotate:
                              desktopDropdown === item.name
                                ? 180
                                : 0,
                          }}
                        >
                          <ChevronDown size={13} />
                        </motion.span>
                      </button>
                    )}

                    {isActive(item.href) && (
                      <motion.span
                        layoutId="navigation-underline"
                        className="absolute -bottom-2 left-0
                          h-0.5 w-full rounded-full
                          bg-[#1D7779]"
                      />
                    )}
                  </div>

                  {/* Desktop dropdown */}
                  <AnimatePresence>
                    {item.children &&
                      desktopDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full
                            w-64 overflow-hidden rounded-xl
                            border border-slate-100 bg-white
                            p-2 shadow-xl"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={`${item.name}-${child.name}`}
                              href={child.href}
                              onClick={closeMenu}
                                  aria-current={pathname === child.href ? "page" : undefined}
                              className="group flex items-center
                                justify-between rounded-lg
                                px-4 py-3 text-sm text-slate-700
                                transition-colors
                                hover:bg-[#1D7779]/5
                                hover:text-[#1D7779]"
                            >
                              {child.name}
                              <ArrowUpRight
                                size={14}
                                className="opacity-0
                                  transition-opacity
                                  group-hover:opacity-100"
                              />
                            </Link>
                          ))}
                        </motion.div>
                      )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Donation and mobile controls */}
            <div className="flex shrink-0 items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:block"
              >
                <Link
                  href="/donate"
                  onClick={closeMenu}
                  className="flex items-center gap-2
                    whitespace-nowrap rounded-lg
                    bg-[#123564] px-5 py-3.5
                    text-sm font-semibold text-white
                    transition-colors hover:bg-[#1D7779]"
                >
                  <Heart size={17} />
                  Donate Now
                </Link>
              </motion.div>

              <button
                type="button"
                aria-label={
                  mobileOpen
                    ? "Close navigation"
                    : "Open navigation"
                }
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex size-11 items-center
                  justify-center rounded-lg border
                  border-slate-200 text-[#123564]
                  transition-colors hover:bg-slate-100
                  xl:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? "close" : "open"}
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.15 }}
                  >
                    {mobileOpen ? (
                      <X size={24} />
                    ) : (
                      <Menu size={24} />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile backdrop */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 top-0 -z-10
                bg-slate-900/40 xl:hidden"
            />
          )}
        </AnimatePresence>

        {/* Mobile navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute left-0 right-0 top-full
                overflow-hidden border-t border-slate-100
                bg-white shadow-xl xl:hidden"
            >
              <div className="max-h-[70dvh]
                overflow-y-auto px-5 py-5 sm:px-8">

                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.035,
                      duration: 0.2,
                    }}
                    className="border-b border-slate-100"
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={
                          pathname === item.href
                            ? "page"
                            : undefined
                        }
                        className={`flex-1 py-4 text-sm
                          font-medium ${
                            isActive(item.href)
                              ? "text-[#1D7779]"
                              : "text-slate-700"
                          }`}
                      >
                        {item.name}
                      </Link>

                      {item.children && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.name} menu`}
                          aria-expanded={
                            mobileDropdown === item.name
                          }
                          onClick={() =>
                            setMobileDropdown(
                              mobileDropdown === item.name
                                ? null
                                : item.name
                            )
                          }
                          className="flex size-11 items-center
                            justify-center text-slate-600"
                        >
                          <motion.span
                            animate={{
                              rotate:
                                mobileDropdown === item.name
                                  ? 180
                                  : 0,
                            }}
                          >
                            <ChevronDown size={18} />
                          </motion.span>
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.children &&
                        mobileDropdown === item.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-1
                              pb-3 pl-4">
                              {item.children.map((child) => (
                                <Link
                                  key={`${item.name}-${child.name}`}
                                  href={child.href}
                                  onClick={closeMenu}
                                  className="block rounded-lg
                                    px-3 py-3 text-sm
                                    text-slate-600
                                    hover:bg-slate-50
                                    hover:text-[#1D7779]"
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                <Link
                  href="/donate"
                  onClick={closeMenu}
                  className="mt-6 flex items-center
                    justify-center gap-2 rounded-lg
                    bg-[#123564] px-6 py-4 text-sm
                    font-semibold text-white
                    hover:bg-[#1D7779]"
                >
                  <Heart size={18} />
                  Donate Now
                </Link>

                <a
                  href="mailto:raphanellek@gmail.com"
                  className="mt-5 flex items-center
                    justify-center gap-2 text-xs
                    text-slate-500"
                >
                  <Mail size={15} />
                  raphanellek@gmail.com
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
