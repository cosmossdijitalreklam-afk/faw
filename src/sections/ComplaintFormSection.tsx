import { ComplaintForm } from "@/components/site/ComplaintForm";

export function ComplaintFormSection() {
  return (
    <section
      dir="rtl"
      aria-label="قسم تقديم الشكوى التجارية"
      className="border-b border-border bg-surface py-16 font-[var(--font-sans)] md:py-24"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-2 font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            قدّم شكواك التجارية الآن
          </h2>
          <p className="mt-3 text-base font-medium leading-relaxed text-muted-foreground">
            يرجى تعبئة النموذج بدقة. سيتم توثيق الشكوى ومعالجتها وفق الأنظمة
            واللوائح الخاصة بحماية المستهلك.
          </p>
        </div>

        {/* غلاف النموذج المزود بحد أدنى للارتفاع لمنع الـ CLS ووسم WebMCP للذكاء الاصطناعي */}
        <div
          id="complaint-form"
          aria-label="نموذج توثيق الشكاوى"
          data-webmcp-tool="complaint_submission"
          className="mx-auto mt-10 min-h-[500px] max-w-4xl scroll-mt-20"
        >
          <ComplaintForm />
        </div>
      </div>
    </section>
  );
}