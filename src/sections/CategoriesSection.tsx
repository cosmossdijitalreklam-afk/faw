"use client";

import {
  Smartphone,
  ShoppingCart,
  Building2,
  Plane,
  CreditCard,
  Wrench,
  Truck,
  Users,
  LucideIcon,
} from "lucide-react";

export interface CategoryItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const categories: CategoryItem[] = [
  { icon: Smartphone, title: "شكاوى الاتصالات والإنترنت", desc: "عقود الهواتف، مشاكل التغطية، ورسوم الخدمات المضافة بدون إذن." },
  { icon: ShoppingCart, title: "التسوق الإلكتروني والمتاجر", desc: "المتاجر الإلكترونية، التأخر في التوصيل، وسياسات الإرجاع المضللة." },
  { icon: Building2, title: "العقارات والوساطة التجارية", desc: "خلافات شركات إدارة العقارات، الرسوم الإدارية، وعقود الوساطة." },
  { icon: Plane, title: "السفر والحجوزات السياحية", desc: "إلغاء وتأخير الرحلات، مشكلات حجوزات الفنادق، والشركات السياحية." },
  { icon: CreditCard, title: "البنوك والخدمات المالية", desc: "الرسوم المجحفة، المعاملات غير المصرح بها، والخدمات المصرفية." },
  { icon: Wrench, title: "الصيانة والخدمات المنزلية", desc: "عقود الصيانة، الأجهزة الكهربائية، والخدمات الفنية غير المطابقة." },
  { icon: Truck, title: "تطبيقات التوصيل للنقل", desc: "تطبيقات التوصيل الذكية، طلبات الطعام، وخدمات النقل الخاص." },
  { icon: Users, title: "خدمات القطاع الخاص الأخرى", desc: "الشكاوى العامة ضد الشركات والمراكز التجارية الخاصة بالدولة." },
];

export function CategoriesSection() {
  return (
    <section dir="rtl" className="py-20 md:py-28 bg-dark-bg border-y border-primary-foreground/10 relative">
      <div className="container-page">
        
        {/* العنوان الرئيسي للسكشن */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-widest text-brand-red">
            القطاعات المشمولة
          </span>
          <h2 className="mt-2 text-3xl font-black text-primary-foreground md:text-4xl tracking-tight">
            مجالات الشكاوى التجارية
          </h2>
          <p className="mt-3 text-sm md:text-base text-primary-foreground/75 font-medium leading-relaxed">
            نغطي مختلف القطاعات التجارية الخاصة لضمان وصول صوتك وحماية حقوقك الشاملة.
          </p>
        </div>

        {/* شبكة البطاقات */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, idx) => (
            <article
              key={idx}
              className="group relative rounded-xl border border-primary-foreground/10 bg-dark-card/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/40 hover:bg-dark-card hover:shadow-2xl"
            >
              {/* أيقونة المجال */}
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-dark-bg text-brand-red transition-all duration-300 group-hover:bg-brand-red group-hover:text-accent-foreground group-hover:scale-110">
                <c.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
              </div>

              {/* عنوان وتفاصيل المجال */}
              <h3 className="mt-5 text-base font-bold text-primary-foreground transition-colors duration-200 group-hover:text-brand-red">
                {c.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-primary-foreground/70 font-medium">
                {c.desc}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}