"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

export interface StepItem {
  n: string;
  title: string;
  desc: string;
}

export const steps: StepItem[] = [
  {
    n: "01",
    title: "تعبئة نموذج الشكوى",
    desc: "إدخال التفاصيل الأساسية والمشكلة وبيانات الشركة المعنية في دقائق.",
  },
  {
    n: "02",
    title: "التدقيق المبدئي للطلب",
    desc: "يقوم الفريق بالتحقق من اكتمال البيانات والأوراق الثبوتية.",
  },
  {
    n: "03",
    title: "إصدار رقم مرجعي ومخاطبة الجهة",
    desc: "تسجيل الشكوى رسمياً وإشعار الشركة بالمخالفة أو المشكلة.",
  },
  {
    n: "04",
    title: "متابعة التسوية والحل",
    desc: "تلقي الإشعارات الفورية حول رد الشركة والحلول المقترحة.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function HowItWorksSection() {
  const reduce = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: EASE },
    },
  };

  return (
    <section
      id="how-it-works"
      dir="rtl"
      aria-label="آلية توثيق ومتابعة الشكاوى"
      className="relative border-y border-border bg-surface py-20 font-[var(--font-sans)] text-foreground md:py-28"
    >
      <div className="container-page">
        {/* العناوين */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-accent/40 bg-primary px-4 py-1.5 text-xs font-bold tracking-wide text-accent shadow-soft">
            خطوات عمل بسيطة
          </span>
          <h2 className="mt-4 font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            آلية توثيق ومتابعة الشكاوى
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-1 w-16 rounded-full bg-accent"
          />
          <p className="mt-4 text-sm font-medium leading-relaxed text-muted-foreground md:text-base">
            آلية عمل شفافة تضمن متابعة حقك برقم مرجعي رسمي.
          </p>
        </div>

        {/* شبكة الخطوات */}
        <motion.ol
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((s) => (
            <motion.li
              key={s.n}
              variants={itemVariants}
              whileHover={reduce ? undefined : { y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-light-card p-6 shadow-soft transition-colors duration-300 hover:border-primary/30 hover:shadow-card"
            >
              {/* شريط علوي يتدرج بين الكحلي والفضي عند التحويم */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-right scale-x-0 bg-gradient-to-l from-primary via-flag-green to-accent transition-transform duration-300 group-hover:scale-x-100"
              />

              {/* رقم الخطوة */}
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/60 bg-accent/20 font-mono text-sm font-extrabold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-accent">
                  {s.n}
                </span>

                <span
                  aria-hidden="true"
                  className="select-none font-mono text-4xl font-black text-primary/10 transition-colors duration-300 group-hover:text-primary/20"
                >
                  {s.n}
                </span>
              </div>

              {/* العنوان والوصف */}
              <h3 className="relative z-10 mt-6 font-[var(--font-heading)] text-base font-bold text-primary md:text-lg">
                {s.title}
              </h3>
              <p className="relative z-10 mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {s.desc}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}