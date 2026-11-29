"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  FileCheck2,
  ArrowLeft,
  CheckCircle,
  FileText,
  Clock,
} from "lucide-react";

interface HeroSectionProps {
  onPrimaryClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const features = [
  {
    id: "framing",
    no: "01",
    icon: FileText,
    title: "تأطير الشكوى",
    text: "تنظيم البيانات والمرفقات وتجهيزها للعرض الفوري.",
    tile: "bg-dark-card text-white",
    iconBox: "bg-accent/15 text-accent ring-1 ring-accent/30",
    body: "text-white/75",
    numColor: "text-white/15",
  },
  {
    id: "tracking",
    no: "02",
    icon: Clock,
    title: "متابعة لحظية",
    text: "معرفة مرحلة الشكوى والتحديثات عبر رقم الطلب.",
    tile: "bg-flag-green text-white",
    iconBox: "bg-white/15 text-white ring-1 ring-white/25",
    body: "text-white/85",
    numColor: "text-white/20",
  },
  {
    id: "fairness",
    no: "03",
    icon: CheckCircle,
    title: "معالجة عادلة",
    text: "ضمان إيصال ملاحظاتك للجهات المختصة بحيادية.",
    tile: "bg-silver-200 text-primary",
    iconBox: "bg-primary text-accent",
    body: "text-muted-foreground",
    numColor: "text-primary/15",
  },
] as const;

interface RevealLineProps {
  text: string;
  className?: string;
  startDelay: number;
  reduce: boolean | null;
}

function RevealLine({ text, className = "", startDelay, reduce }: RevealLineProps) {
  const words = text.split(" ");

  return (
    <span className={`block ${className}`}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom py-1.5 me-[0.28em] last:me-0"
        >
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "115%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.72,
              delay: startDelay + index * 0.08,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ختم هندسي: حلقات متدرجة + حلقة تدرّج تدور ببطء + اللوغو بالمركز */
function SealEmblem({ reduce }: { reduce: boolean | null }) {
  const ticks = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <div
      aria-hidden="true"
      className="relative aspect-square h-52 sm:h-60 md:h-full md:max-h-[26rem]"
    >
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <circle cx="200" cy="200" r="196" className="fill-silver-300" />
        <circle cx="200" cy="200" r="160" className="fill-silver-400" />
        <circle cx="200" cy="200" r="124" className="fill-emerald-300" />
        <circle cx="200" cy="200" r="94" className="fill-emerald-500" />
        <circle cx="200" cy="200" r="80" className="fill-white" />
      </svg>

      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        {ticks.map((angle) => (
          <line
            key={angle}
            x1="200"
            y1="22"
            x2="200"
            y2={angle % 30 === 0 ? 38 : 31}
            transform={`rotate(${angle} 200 200)`}
            className="stroke-emerald-900"
            strokeWidth="2"
            strokeLinecap="round"
            opacity={angle % 30 === 0 ? 0.55 : 0.28}
          />
        ))}
      </motion.svg>

      <img
        src="/hh.png"
        alt=""
        className="absolute inset-0 m-auto h-[30%] w-[30%] object-contain"
      />
    </div>
  );
}

export function HeroSection({ onPrimaryClick }: HeroSectionProps) {
  const reduce = useReducedMotion();

  const grid: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: reduce ? 0 : 0.05 },
    },
  };

  const tile: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 22, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: EASE },
    },
  };

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  return (
    <section
      dir="rtl"
      aria-label="الرئيسية - منصة حماية المستهلك"
      className="px-3 pt-3 pb-3 md:px-5 md:pt-5 md:pb-5"
    >
      <motion.div
        variants={grid}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-3 md:h-[calc(100svh-9rem)] md:min-h-[34rem] md:grid-cols-12 md:grid-rows-[minmax(0,1fr)_auto] md:gap-4"
      >
        {/* البطاقة الرئيسية */}
        <motion.div
          variants={tile}
          className="relative isolate flex flex-col justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-dark-card to-dark-bg p-6 sm:p-7 md:col-span-8 md:rounded-[2.75rem] md:p-12"
        >
          {/* زخرفة دوائر خفيفة في الزاوية */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="pointer-events-none absolute -bottom-32 -start-32 -z-10 h-96 w-96 text-accent opacity-[0.12]"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <circle key={i} cx="200" cy="200" r={24 + i * 22} />
            ))}
          </svg>

          <h1 className="font-bold tracking-tight text-white leading-[1.3] text-3xl sm:text-5xl lg:text-[clamp(2rem,5.6vh,3.25rem)]">
            <RevealLine
              text="منصة حماية المستهلك"
              startDelay={0.25}
              reduce={reduce}
            />
            <RevealLine
              text="لرفع وتقديم شكاوى المستهلك"
              className="text-accent font-normal"
              startDelay={0.5}
              reduce={reduce}
            />
          </h1>

          <motion.div
            aria-hidden="true"
            className="mt-3 h-1 w-28 origin-right rounded-full bg-accent"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.95, ease: EASE }}
          />

          <motion.p
            {...fadeUp(0.8)}
            className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-white/85 sm:text-lg"
          >
            منصة رقمية لتقديم شكاوى المستهلكين وملاحظاتهم بسهولة، مع تنظيم
            بيانات الشكوى وتسهيل متابعة الطلب من مكان واحد.
          </motion.p>

          <motion.div {...fadeUp(0.95)} className="mt-7">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-7 py-3.5 sm:px-8 sm:py-4 text-base font-bold text-accent-foreground shadow-glow transition-[background-color,box-shadow,transform] duration-300 hover:bg-brand-red-hover hover:shadow-card active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <FileCheck2 className="h-5 w-5 shrink-0" />
              <span>تقديم شكوى جديدة</span>
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* بطاقة الختم */}
        <motion.div
          variants={tile}
          className="flex min-h-0 items-center justify-center overflow-hidden rounded-[2rem] bg-silver-100 p-6 md:col-span-4 md:rounded-[2.75rem]"
        >
          <SealEmblem reduce={reduce} />
        </motion.div>

        {/* بطاقات المزايا السفلية */}
        {features.map(
          ({ id, no, icon: Icon, title, text, tile: tileCls, iconBox, body, numColor }) => (
            <motion.div
              key={id}
              variants={tile}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className={`relative flex items-start gap-3.5 sm:gap-4 overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] p-4 sm:p-5 md:col-span-4 md:rounded-[2rem] ${tileCls}`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-2.5 end-3.5 sm:top-1 sm:end-4 select-none font-mono text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight ${numColor}`}
              >
                {no}
              </span>

              <div className={`relative z-10 shrink-0 rounded-2xl p-2.5 sm:p-3 ${iconBox}`}>
                <Icon className="h-5 w-5" />
              </div>

              <div className="relative z-10 min-w-0 flex-1 pe-10 sm:pe-12">
                <h2 className="text-sm sm:text-base font-bold leading-snug">{title}</h2>
                <p className={`mt-1 text-xs sm:text-sm leading-relaxed ${body}`}>{text}</p>
              </div>
            </motion.div>
          )
        )}
      </motion.div>
    </section>
  );
}