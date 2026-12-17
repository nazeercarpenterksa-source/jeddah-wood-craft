import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeader } from "@/routes/index";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا | نجار الحمدانية جده فك و تركيب اثاث و صيانه - Contact" },
      { name: "description", content: "تعرف على خدمات نجار الحمدانية في جدة ومناطق التغطية وساعات العمل." },
      { property: "og:title", content: "تواصل معنا | نجار الحمدانية جده فك و تركيب اثاث و صيانه" },
      { property: "og:description", content: "موقع نجار الحمدانية ومناطق الخدمة وساعات العمل في جدة." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.nazeercarpenter.com/contact" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "تواصل معنا | نجار الحمدانية جده فك و تركيب اثاث و صيانه" },
      { name: "twitter:description", content: "موقع نجار الحمدانية ومناطق الخدمة وساعات العمل في جدة." },
    ],
    links: [{ rel: "canonical", href: "https://www.nazeercarpenter.com/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div>
      <section className="wood-grain text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link to="/" className="text-gold text-sm">← الرئيسية</Link>
          <h1 className="text-4xl md:text-5xl font-black mt-4">تواصل <span className="text-gold">معنا</span></h1>
          <p className="mt-4 text-white/70 max-w-xl">تعرف على موقعنا ومناطق الخدمة وساعات العمل في جدة.</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10">
          <div className="bg-ink text-white rounded-lg p-6 md:p-8">
            <SectionHeader dark align="start" kicker="خدمات النجارة" titleAr="نخدم حي الحمدانية وجدة" titleEn="Serving Jeddah" />
            <p className="mt-6 text-white/70 leading-relaxed">نقدم خدمات فك وتركيب الأثاث وصيانة الأبواب والمطابخ في حي الحمدانية وجميع أحياء جدة.</p>
          </div>

          <div className="space-y-4">
            <div className="border border-border rounded-lg p-6">
              <div className="text-sm text-muted-foreground">ساعات العمل</div>
              <div className="font-bold text-lg mt-1">السبت - الخميس</div>
              <div className="text-gold font-bold">7 صباحاً — 10 مساءً</div>
            </div>
            <div className="aspect-video bg-ink rounded-lg overflow-hidden border border-border">
              <iframe
                title="Jeddah"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d237719.7!2d39.05!3d21.54!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2ssa!4v1700000000000"
                className="w-full h-full grayscale contrast-125"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
