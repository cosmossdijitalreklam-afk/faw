import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { buildHead } from "@/components/site/seo";

export const Route = createFileRoute("/thank-you")({
  head: () =>
    buildHead({
      title: "تم استلام شكواك بنجاح | منصة حماية المستهلك",
      description:
        "شكرًا لتقديم شكواك عبر منصة حماية المستهلك تم استلام الطلب وبدأت عملية المراجعة.",
      path: "/thank-you",
    }),
  component: ThankYouPage,
});

const steps = [
  {
    id: "01",
    title: "تم استلام الشكوى",
    desc: "تم تسجيل بياناتك والمرفقات بنجاح في النظام.",
    status: "completed" as const,
    icon: Check,
  },
  {
    id: "02",
    title: "قيد المراجعة والتدقيق",
    desc: "يقوم الفريق المختص بالتحقق من تفاصيل الشكوى.",
    status: "active" as const,
    icon: Clock3,
  },
  {
    id: "03",
    title: "متابعة الحالة والإشعار",
    desc: "ستصلك التحديثات والقرار النهائي عبر البريد.",
    status: "upcoming" as const,
    icon: Mail,
  },
];

function ThankYouPage() {
  return (
    <section
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-light-bg text-foreground flex items-center py-14 md:py-20"
    >
      {/* خلفية هندسية وتوهج لوني ناعم */}
      <div className="pointer-events-none absolute inset-0">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-primary/[0.06] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(var(--color-primary) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="container-page relative z-10 max-w-4xl">
        {/* البطاقة الرئيسية الموحدة */}
        <div className="overflow-hidden rounded-3xl border border-border bg-light-card shadow-card">
          
          {/* الجزء العلوي الداكن (هيدر رسمي زمردي + ذهبي) */}
          <div className="relative overflow-hidden bg-dark-bg px-6 py-12 text-center md:px-12 md:py-14">
            {/* لمسة ضوئية ذهبية داخل الهيدر */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-l from-transparent via-accent to-transparent"
            />

            {/* شارة الحالة */}
            <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-accent/35 bg-dark-card/90 px-4 py-1.5 text-xs font-bold text-accent">
              <CheckCircle2 className="h-4 w-4 text-flag-green" aria-hidden="true" />
              <span>تم توثيق وتسجيل الطلب بنجاح</span>
            </div>

            {/* أيقونة النجاح المركزية */}
            <div className="relative z-10 mx-auto my-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/30 bg-dark-card shadow-glow">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-flag-green text-primary-foreground">
                <FileCheck2 className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
              </div>
            </div>

            {/* العنوان والوصف */}
            <h1 className="relative z-10 text-3xl font-black tracking-tight text-primary-foreground md:text-5xl">
              شكواك وصلت إلينا بنجاح
            </h1>
            <p className="relative z-10 mx-auto mt-4 max-w-xl text-sm leading-7 text-primary-foreground/80 md:text-base">
              نشكرك على ثقتك بـ{" "}
              <span className="font-bold text-accent">منصة حماية المستهلك</span>.
              تم إدراج شكواك في نظام المراجعة الرسمي وسيتولى فريقنا المختص متابعتها.
            </p>
          </div>

          {/* الجزء السفلي الفاتح (مسار الطلب + التنويه + الإجراءات) */}
          <div className="p-6 md:p-10">
            {/* شريط عنوان المسار */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
                <h2 className="text-base font-extrabold text-primary md:text-lg">
                  مسار معالجة الشكوى
                </h2>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold text-primary">
                <Clock3 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                الاستجابة الأولية خلال 24 ساعة عمل
              </span>
            </div>

            {/* شبكة الخطوات الثلاث */}
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {steps.map((step) => {
                const isCompleted = step.status === "completed";
                const isActive = step.status === "active";

                return (
                  <div
                    key={step.id}
                    className={`relative rounded-2xl border p-5 transition-all ${
                      isActive
                        ? "border-accent/50 bg-surface shadow-soft"
                        : isCompleted
                        ? "border-flag-green/30 bg-flag-green/[0.04]"
                        : "border-border bg-light-bg/50 opacity-80"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`grid h-10 w-10 place-items-center rounded-xl ${
                          isCompleted
                            ? "bg-flag-green text-primary-foreground"
                            : isActive
                            ? "bg-primary text-accent"
                            : "border border-border bg-light-card text-muted"
                        }`}
                      >
                        <step.icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <span
                        className={`text-xs font-black tracking-wider ${
                          isCompleted
                            ? "text-flag-green"
                            : isActive
                            ? "text-accent"
                            : "text-muted"
                        }`}
                      >
                        {step.id}
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm font-extrabold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* بطاقة تنبيه البريد الإلكتروني */}
            <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-foreground">
                    تحقق من بريدك الإلكتروني
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                    أرسلنا إليك نسخة تأكيد تحتوي على الرقم المرجعي لمتابعة حالة الشكوى.
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 self-start rounded-lg bg-light-card px-3 py-1.5 text-xs font-bold text-primary border border-border sm:self-center">
                <ShieldCheck className="h-4 w-4 text-flag-green" aria-hidden="true" />
                <span>توثيق رسمي مشفّر</span>
              </div>
            </div>

            {/* أزرار الإجراءات */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>بياناتك محمية وتُعالج بسرية تامة وفق الأنظمة المعتمدة</span>
              </div>

              <Link
                to="/"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-dark-card hover:-translate-y-0.5 hover:shadow-card sm:w-auto"
              >
                <span>العودة للصفحة الرئيسية</span>
                <ArrowLeft
                  className="h-4 w-4 text-accent transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}