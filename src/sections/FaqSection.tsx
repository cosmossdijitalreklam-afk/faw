import { Link } from "@tanstack/react-router";
import { HelpCircle, ChevronLeft } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export const faqPreview: FaqItem[] = [
  {
    q: "كيف تعمل منصة حماية المستهلك لتقديم الشكاوى؟",
    a: "تتيح لك المنصة تقديم بيانات شكواك والوثائق الداعمة بسهولة. يقوم فريقنا بمراجعتها، توثيقها برقم مرجعي، ثم مخاطبة الشركة المعنية لمتابعة التوصل إلى حل إيجابي.",
  },
  {
    q: "هل خدمة تقديم الشكوى مجانية للمستهلكين في الإمارات؟",
    a: "نعم، خدمة توثيق وتقديم ومتابعة الشكاوى مجانية بالكامل لجميع المستهلكين والمتعاملين داخل دولة الإمارات العربية المتحدة.",
  },
  {
    q: "ما الدور الذي تقوم به المنصة لحل المشكلة مع الشركة؟",
    a: "نقوم بتوثيق الشكوى قانونياً، إصدار الرقم المرجعي، ومخاطبة إدارة المنشأة التجارية للوصول إلى تسوية عادلة تحمي حقوق المستهلك وفق الأنظمة المتبعة.",
  },
];

export function FaqSection() {
  return (
    <section
      dir="rtl"
      aria-label="الأسئلة الشائعة"
      className="border-t border-border bg-surface py-20 font-[var(--font-sans)] text-foreground md:py-28"
    >
      <div className="container-page grid gap-10 lg:grid-cols-3 lg:items-start">
        {/* العمود الجانبي للعنوان */}
        <div className="lg:sticky lg:top-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-primary px-4 py-1.5 text-xs font-bold text-accent shadow-soft">
            <HelpCircle className="h-4 w-4 shrink-0" />
            <span>الأسئلة الشائعة</span>
          </div>

          <h2 className="mt-4 font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            استفسارات تتكرر باستمرار
          </h2>

          <div
            aria-hidden="true"
            className="mt-3 h-1 w-16 rounded-full bg-accent"
          />

          <p className="mt-4 text-sm font-medium leading-relaxed text-muted-foreground md:text-base">
            إليك إجابات لأبرز الأسئلة المتعلقة بتقديم وتوثيق الشكاوى التجارية
            للمستهلكين.
          </p>

          <Link
            to="/faq"
            className="group mt-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-light-card px-5 py-2.5 text-sm font-bold text-primary shadow-soft transition-all duration-300 hover:border-primary hover:bg-primary hover:text-accent"
          >
            <span>عرض جميع الأسئلة</span>
            <ChevronLeft
              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* قائمة الأسئلة */}
        <dl className="space-y-4 lg:col-span-2">
          {faqPreview.map((f) => (
            <div
              key={f.q}
              className="group relative overflow-hidden rounded-3xl border border-border bg-light-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card md:p-7"
            >
              {/* شريط جانبي يظهر عند التحويم */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-primary via-flag-green to-accent transition-transform duration-300 group-hover:scale-y-100"
              />

              <dt className="font-[var(--font-heading)] text-base font-bold text-primary md:text-lg">
                {f.q}
              </dt>
              <dd className="mt-2.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {f.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}