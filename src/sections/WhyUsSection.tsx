"use client";

import { ShieldCheck, Clock, Scale, Users, ArrowLeft, LucideIcon } from "lucide-react";

export interface FeatureItem {
  icon: LucideIcon;
  number: string;
  title: string;
  desc: string;
}

export const whyUs: FeatureItem[] = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "منصة معتمدة وموثوقة",
    desc: "معايير مهنية وقانونية صارمة لضمان موثوقية وحماية كافة الأطراف.",
  },
  {
    icon: Clock,
    number: "02",
    title: "معالجة سريعة وفعالة",
    desc: "بدء مراجعة الشكوى واتخاذ الإجراءات الأولية خلال 24 ساعة عمل.",
  },
  {
    icon: Scale,
    number: "03",
    title: "توثيق قانوني متكامل",
    desc: "إصدار ملف مرجعي موحد للشكوى يمكن استخدامه في المتابعات الرسمية.",
  },
  {
    icon: Users,
    number: "04",
    title: "دعم مخصص للمستهلك",
    desc: "فريق عمل يتفهم القوانين المحلية ويدعم المستهلك خطوة بخطوة.",
  },
];

interface WhyUsSectionProps {
  onPrimaryClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function WhyUsSection({ onPrimaryClick }: WhyUsSectionProps) {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden py-20 md:py-28 bg-dark-bg border-y border-primary-foreground/10"
    >
      {/* إضاءة محيطية خفيفة بألوان الهوية في الخلفية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-red/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-dark-card blur-3xl"
      />

      <div className="container-page relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
        {/* الجزء الأيمن: العنوان والنص + الزر */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/30 bg-dark-card/80 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              مميزات المنصة
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black text-primary-foreground md:text-4xl leading-tight tracking-tight">
            لماذا تعتبر منصتنا الخيار الأفضل لتوثيق شكواك؟
          </h2>

          <p className="mt-4 text-sm md:text-base text-primary-foreground/75 font-medium leading-relaxed">
            نوفر لك منصة متكاملة وسلسة تجمع بين السرعة والشفافية التامة في التعامل مع القضايا والشكاوى التجارية في كافة إمارات الدولة.
          </p>

          <div className="mt-8">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-brand-red hover:bg-brand-red-hover px-7 py-3.5 text-sm font-extrabold text-accent-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
            >
              <span>تقديم شكوى جديدة</span>
              <ArrowLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* الجزء الأيسر: شبكة الكروت بتلاعب لوني */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {whyUs.map((w, idx) => (
            <article
              key={idx}
              className="group relative overflow-hidden rounded-2xl border border-primary-foreground/10 bg-gradient-to-br from-dark-card via-dark-card/90 to-dark-bg p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/50 hover:shadow-card flex flex-col justify-between min-h-[200px]"
            >
              {/* خط ذهبي علوي يظهر بسلاسة عند التمرير */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-brand-red via-brand-red/70 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* توهج لوني داخلي في الزاوية */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-brand-red/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-brand-red/15"
              />

              {/* الصف العلوي: الأيقونة + الرقم الزخرفي */}
              <div className="relative z-10 flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-dark-bg/80 text-brand-red border border-brand-red/25 transition-all duration-300 group-hover:bg-brand-red group-hover:text-accent-foreground group-hover:border-brand-red group-hover:scale-105">
                  <w.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                </div>

                <span className="text-3xl font-black tracking-tighter text-primary-foreground/10 transition-colors duration-300 group-hover:text-brand-red/30 select-none">
                  {w.number}
                </span>
              </div>

              {/* النصوص */}
              <div className="relative z-10 mt-6">
                <h3 className="text-base font-bold text-primary-foreground transition-colors duration-200 group-hover:text-brand-red">
                  {w.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-primary-foreground/70 font-medium">
                  {w.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}