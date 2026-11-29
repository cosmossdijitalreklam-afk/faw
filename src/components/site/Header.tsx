"use client";

import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { Menu, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/how-it-works", label: "كيف تعمل المنصة" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);
  const activeTo = navItems.find((n) => isActive(n.to))?.to ?? null;

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header dir="rtl" className="sticky top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
      {/* الكبسولة الرئيسية */}
      <motion.div
        initial={reduce ? false : { y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={cn(
          "flex items-center justify-between gap-4 rounded-full border border-white/10 bg-dark-bg/85 backdrop-blur-xl ps-5 pe-2 transition-all duration-500 md:ps-8 md:pe-2.5",
          scrolled
            ? "h-16 shadow-card border-accent/20"
            : "h-[4.5rem] md:h-20 shadow-soft"
        )}
      >
        {/* 1. اللوغو والعنوان */}
        <Link
          to="/"
          className="group flex items-center gap-3 transition-transform duration-200 active:scale-95"
        >
          <img
            src="/logo2.png"
            alt="شعار دولة الإمارات العربية المتحدة"
            className="h-10 w-auto object-contain md:h-11"
          />
          <span className="hidden h-8 w-px bg-white/15 sm:block" aria-hidden />
          <div className="flex flex-col justify-center">
            <span className="text-sm font-bold leading-tight tracking-wide text-white md:text-base">
              منصة حماية المستهلك
            </span>
            <span className="text-[10px] font-medium tracking-wider text-accent/90 md:text-xs">
              البوابة الرسمية الموحدة للشؤون والشكاوى
            </span>
          </div>
        </Link>

        {/* 2. روابط التنقل مع مؤشر يتحرك بين الروابط */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {navItems.map((n) => {
            const active = isActive(n.to);
            const showPill = (hovered ?? activeTo) === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                onMouseEnter={() => setHovered(n.to)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  active ? "text-white font-bold" : "text-white/70 hover:text-white"
                )}
              >
                {showPill && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden
                    className={cn(
                      "absolute inset-0 -z-0 rounded-full",
                      hovered && hovered !== activeTo
                        ? "bg-white/10"
                        : "bg-white/10 ring-1 ring-accent/40"
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{n.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* 3. زر الشكوى + زر القائمة */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            hash="complaint-form"
            className="group hidden items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-all duration-300 hover:bg-brand-red-hover hover:shadow-glow active:scale-95 md:inline-flex"
          >
            <span>تقديم شكوى</span>
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
          </Link>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={reduce ? false : { rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={reduce ? undefined : { rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      {/* قائمة الموبايل: بطاقة مدورة تنزل تحت الكبسولة */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-2 overflow-hidden rounded-3xl border border-white/10 bg-dark-bg/95 p-3 shadow-card backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((n, i) => (
                <motion.div
                  key={n.to}
                  initial={reduce ? false : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: EASE }}
                >
                  <Link
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive(n.to)
                        ? "bg-white/10 font-bold text-accent"
                        : "text-white/75 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.35, ease: EASE }}
                className="mt-2 border-t border-white/10 pt-3"
              >
                <Link
                  to="/"
                  hash="complaint-form"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-accent-foreground shadow-glow"
                >
                  <span>تقديم شكوى الآن</span>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}