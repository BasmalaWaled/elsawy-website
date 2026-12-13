
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import BookingForm from "./booking-form";
import { branches } from "./booking-data";
import MobileActionBar from "./mobile-action-bar";
import MotionEffects from "./motion-effects";
import OurWorkGallery from "./our-work-gallery";
import SiteHeader from "./site-header";

const services = [
  {
    icon: "01",
    title: "تغليف الأثاث",
    description:
      "تغليف قطع الأثاث والمقتنيات لحمايتها أثناء النقل والحفاظ عليها.",
  },
  {
    icon: "02",
    title: "تغليف الصيني والتحف",
    description:
      "تجهيز الأدوات القابلة للكسر وتغليفها بعناية داخل الكراتين.",
  },
  {
    icon: "03",
    title: "فك وتركيب الأثاث",
    description:
      "فك وتركيب قطع الأثاث مثل الدواليب وغرف النوم باهتمام.",
  },
  {
    icon: "04",
    title: "أوناش هيدروليكية",
    description:
      "رفع وتنزيل الأثاث باستخدام الأوناش حسب طبيعة المكان.",
  },
  {
    icon: "05",
    title: "سيارات نقل الأثاث",
    description:
      "تحميل الأثاث ونقله بسيارات مجهزة لتناسب طبيعة عملية النقل.",
  },
  {
    icon: "06",
    title: "الاهتمام بالمقتنيات",
    description:
      "التعامل مع الأثاث والمقتنيات بحرص في جميع مراحل التجهيز والنقل.",
  },
  {
    icon: "07",
    title: "فريق عمل متخصص",
    description:
      "فريق عمل لتنفيذ خطوات التغليف والفك والتركيب والتحميل.",
  },
  {
    icon: "08",
    title: "خدمة نقل متكاملة",
    description:
      "تنسيق مراحل النقل بداية من التجهيز وحتى الوصول إلى المكان الجديد.",
  },
];

const serviceHighlights = [
  { title: "تغليف كامل", service: services[0] },
  { title: "فك وتركيب", service: services[2] },
  { title: "ونش هيدروليكي", service: services[3] },
  { title: "سيارات نقل", service: services[4] },
];

const serviceRows = [
  {
    ...serviceHighlights[0],
    relatedService: services[1],
    tags: ["كراتين", "استرتش", "بابلز"],
  },
  {
    ...serviceHighlights[1],
    relatedService: services[6],
    tags: ["دواليب", "غرف نوم", "مطابخ", "تكيفات"],
  },
  {
    ...serviceHighlights[2],
    relatedService: services[5],
    tags: ["أدوار عالية", "تشغيل آمن"],
  },
  {
    ...serviceHighlights[3],
    relatedService: services[7],
    tags: ["سيارات مغلقه مخصصه لنقل الاثاث"]
  },
];

function ServiceIcon({ index }: { index: number }) {
  const paths = [
    <>
      <path d="m3 7 9-4 9 4-9 4-9-4Z" />
      <path d="M3 7v10l9 4 9-4V7M12 11v10" />
    </>,
    <>
      <path d="m14.5 6.5 3-3a4 4 0 0 1-5 5l-7.8 7.8a2.1 2.1 0 0 0 3 3l7.8-7.8a4 4 0 0 1 5-5l-3 3-3-3Z" />
    </>,
    <>
      <path d="M5 20h14M8 20V9m8 11V9M6 9h12l-2-5h-8L6 9Z" />
      <path d="M12 9v8m-3-3 3 3 3-3" />
    </>,
    <>
      <path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z" />
      <circle cx="7.5" cy="19" r="1.5" />
      <circle cx="17.5" cy="19" r="1.5" />
    </>,
  ];

  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {paths[index]}
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v7h4v-7h3.5l.5-4h-4V9c0-.7.3-1 1-1Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M15.5 3c.3 2.3 1.7 4.1 4.5 4.4v3.2c-1.7-.1-3.1-.6-4.5-1.5v6.1a6.2 6.2 0 1 1-5.4-6.1v3.3a3 3 0 1 0 2.2 2.9V3h3.2Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z" />
      <path d="M9 8.5c.3-.5.6-.5.9-.5l.6 1.5-.7.9c.4.8 1.1 1.5 1.9 1.9l.9-.7 1.5.6c0 .3 0 .6-.5.9-.5.4-1.1.6-2 .2a7.5 7.5 0 0 1-3.1-2.4c-.5-.8-.8-1.6-.5-2.4.2-.4.5-.8 1-.9Z" />
    </svg>
  );
}

const reviews = [
  { src: "/images/company-image-07.jpg", alt: "رأي العميل Hamada Gamal" },
  { src: "/images/company-image-08.jpg", alt: "رأي العميل Ahmed Abdelmksoud" },
  { src: "/images/company-image-09.jpg", alt: "رأي العميل هيثم المريوطي" },
  { src: "/images/company-image-10.jpg", alt: "رأي العميل Rony Monna" },
  { src: "/images/company-image-11.jpg", alt: "رأي العميل Amr Anwar" },
  { src: "/images/company-image-12.jpg", alt: "رأي أحد عملائنا" },
];

const movingSteps = [
  {
    number: "01",
    title: "نسمع تفاصيلك",
    description:
      "شاركنا عنواني الرفع والإنزال، طبيعة الأثاث، والخدمات التي تحتاجها.",
  },
  {
    number: "02",
    title: "نرتب عملية النقل",
    description:
      "ننسق معك الموعد والتجهيزات المناسبة، من التغليف والفك إلى الونش وسيارة النقل.",
  },
  {
    number: "03",
    title: "نوصل أثاثك بعناية",
    description:
      "يتولى فريق العمل نقل المقتنيات وترتيب خطوات الوصول إلى المكان الجديد.",
  },
];

const faqs = [
  {
    question: "ما الخدمات التي يمكن طلبها مع نقل الأثاث؟",
    answer:
      "يمكنك تحديد التغليف، وفك وتركيب الأثاث، واستخدام الونش الهيدروليكي، وسيارة نقل الأثاث ضمن طلبك.",
  },
  {
    question: "هل توفرون ونشًا هيدروليكيًا لكل عملية نقل؟",
    answer:
      "تتوفر خدمة الونش الهيدروليكي، ويتم تنسيق استخدامها حسب طبيعة المكان والاحتياج.",
  },
  {
    question: "كيف أرسل تفاصيل طلب النقل؟",
    answer:
      "املأ نموذج الحجز وسيفتح واتساب برسالة مرتبة بالتفاصيل التي أدخلتها لإرسالها إلى الفرع الذي تختاره.",
  },
  {
    question: "ما المناطق التي تخدمونها؟",
    answer:
      "تخدم شركة الساوي عملاءها في مراكز محافظة المنيا، ويمكنك التواصل مع فرعي بني مزار أو مغاغة لتنسيق الخدمة.",
  },
];

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Home() {
  const currentYear = await getCurrentYear();

  return (
    <main>
      <MotionEffects />
      <SiteHeader currentPage="home" />

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-kicker">
              <span className="hero-kicker-mark" aria-hidden="true" />
              خبرة محلية في نقل الأثاث بمحافظة المنيا
            </span>
            <h1>
              من أول قطعة...
              <br />
              <span>لآخر تفصيلة</span>
            </h1>
            <p>
              نقل أثاثك يبدأ بتخطيط يراعي تفاصيل بيتك. من التغليف والفك والتركيب
              إلى الونش الهيدروليكي وسيارات النقل، ننسق كل خطوة بعناية.
            </p>

            <div className="hero-actions">
              <Link className="button button-orange" href="/booking">
                ابدأ طلبك الآن
                <span aria-hidden="true">←</span>
              </Link>
              <a className="button button-outline" href="#gallery">
                تعرّف على خدماتنا
              </a>
            </div>

            <div className="hero-proof">
              <span className="hero-proof-number">من بيتك لبيتك</span>
              <span className="hero-proof-copy">
                فريق وخدمات متكاملة لنقل أثاثك داخل محافظة المنيا
              </span>
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-image-frame">
              <Image
                src="/images/company-image-02.jpg"
                alt="ونش الساوي الهيدروليكي أثناء رفع الأثاث"
                width={709}
                height={710}
                priority
                className="hero-image"
              />
            </div>
            <div className="hero-image-stamp">
              <span>ونش هيدروليكي</span>
              <small>
                الساوي · نقل الأثاث
              </small>
            </div>
          </div>
        </div>
      </section>

      <section className="service-summary" aria-label="ملخص خدماتنا">
        <div className="container service-summary-grid">
          {serviceHighlights.map((highlight, index) => (
            <a
              className="service-summary-item"
              href="#services"
              key={highlight.title}
            >
              <span className="service-summary-icon">
                <ServiceIcon index={index} />
              </span>
              <span className="service-summary-copy">
                <strong>{highlight.title}</strong>
                <small>{highlight.service.description}</small>
              </span>
              <span className="service-summary-arrow" aria-hidden="true">
                ←
              </span>
            </a>
          ))}
        </div>
      </section>

      <MobileActionBar currentPage="home" />

      <section className="services-section section" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">القسم 02 / الخدمات</span>
            <h2>من التجهيز إلى الوصول</h2>
            <p>
              خدمات متكاملة لتجهيز الأثاث ونقله، مع مراعاة طبيعة كل قطعة ومكان
              النقل.
            </p>
          </div>

          <div className="service-list">
            {serviceRows.map((service, index) => (
              <details className="service-row" key={service.title}>
                <summary className="service-row-main">
                  <span className="service-row-number" dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="service-row-content">
                    <h3 className="service-row-title">{service.title}</h3>
                    <p className="service-row-description">
                      {service.service.description}
                    </p>
                  </div>
                  <div className="service-row-tags">
                    {service.tags.map((tag) => (
                      <span className="service-row-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="service-row-more">
                    اعرف أكثر
                    <span className="service-row-arrow" aria-hidden="true">
                      ←
                    </span>
                  </span>
                </summary>
                <div className="service-row-related">
                  <h4>{service.relatedService.title}</h4>
                  <p>{service.relatedService.description}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section" id="how-it-works">
        <div className="container process-layout">
          <div className="process-intro">
            <span className="eyebrow">طريقة العمل</span>
            <h2>خطوات واضحة، ونقل أهدأ</h2>
            <p>
              نبدأ بفهم احتياجك، ثم ننسق الخدمة المناسبة حتى تصل مقتنياتك إلى
              وجهتها.
            </p>
            <Link className="text-link" href="/booking">
              جهّز تفاصيل طلبك <span aria-hidden="true">←</span>
            </Link>
          </div>
          <div className="process-steps">
            {movingSteps.map((step) => (
              <article className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="work-section"
        id="gallery"
        aria-labelledby="gallery-heading"
      >
        <div className="work-page-intro">
          <div className="container work-page-intro-inner">
            <div className="work-page-title">
              <nav className="work-breadcrumb" aria-label="مسار التنقل">
                <ol>
                  <li>القسم 03</li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">أعمالنا</li>
                </ol>
              </nav>
              <h2 id="gallery-heading">أعمالنا</h2>
            </div>
            <p className="work-page-description">
              صور من أعمال التغليف والفك والتركيب واستخدام الونش الهيدروليكي.
            </p>
          </div>
        </div>

        <div className="work-gallery-section">
          <div className="container">
            <OurWorkGallery />
          </div>
        </div>
      </section>

      <section className="reviews-section section" id="reviews">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">ثقة عملائنا</span>
            <h2>آراء وتجارب عملائنا</h2>
            <p>آراء العملاء كما وردت في الصور المرسلة.</p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <figure className="review-card" key={review.src}>
                <Image
                  src={review.src}
                  alt={review.alt}
                  width={1536}
                  height={1536}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="branches-section section" id="branches">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">تواصل معنا</span>
            <h2>فروع شركة الساوي</h2>
            <p>
              نخدم عملاءنا في مراكز محافظة المنيا، ويمكنك التواصل مع الفرع
              الأقرب إليك لتنسيق تفاصيل النقل.
            </p>
          </div>

          <div className="branches-grid">
            {branches.map((branch) => (
              <article className="branch-card" key={branch.name}>
                <div className="branch-mark" aria-hidden="true">
                  0{branches.indexOf(branch) + 1}
                </div>
                <h3>{branch.name}</h3>
                <p className="branch-address">{branch.address}</p>

                <div className="branch-phones">
                  {branch.phones.map((phone) => (
                    <a
                      className="phone-link"
                      href={`tel:${phone.number}`}
                      key={phone.number}
                      dir="ltr"
                    >
                      {phone.number}
                    </a>
                  ))}
                </div>

                <div className="branch-actions">
                  {branch.phones.map((phone) => (
                    <a
                      className="whatsapp-link"
                      href={`https://wa.me/${phone.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      key={phone.whatsapp}
                    >
                      واتساب
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="container faq-layout">
          <div className="section-heading">
            <span className="eyebrow">قبل ما تبدأ</span>
            <h2>أسئلة تتكرر</h2>
            <p>
              إجابات سريعة تساعدك في معرفة تفاصيل خدمات نقل الأثاث مع الساوي.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span className="faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="booking-section section" id="booking">
        <div className="container booking-layout">
          <div className="booking-intro">
            <span className="eyebrow">طلب نقل أثاث</span>
            <h2>كل التفاصيل في رسالة واحدة</h2>
            <p>
              املأ البيانات التي تعرفها، وسنجهز لك رسالة واتساب مرتبة لإرسالها
              إلى الفرع الأقرب إليك.
            </p>
            <div className="booking-note">
              <span className="booking-note-mark" aria-hidden="true">
                01
              </span>
              <p>
                كلما كانت تفاصيل العنوان والأثاث أوضح، سهل علينا تنسيق الخدمة
                المناسبة.
              </p>
            </div>
            <a className="booking-phone" href="tel:01007150071" dir="ltr">
              01007150071
              <span>اتصل بنا عند الحاجة</span>
            </a>
          </div>
          <BookingForm />
        </div>
      </section>

      <footer className="site-footer">
        <section className="contact-section" id="contact">
          <div className="container contact-content">
            <div className="contact-intro">
              <span className="contact-kicker">تواصل مباشر</span>
              <h2>جاهز تبدأ؟</h2>
              <p>
                تواصل مع فرعك الأقرب لتنسيق تفاصيل نقل أثاثك داخل محافظة المنيا.
              </p>
            </div>
          </div>
        </section>

        <div className="container footer-main">
          <section className="footer-brand">
            <div className="footer-brand-mark">
              <Image
                className="footer-brand-logo"
                src="/images/company-logo-transparent.webp"
                alt="شعار الساوي لنقل الأثاث"
                width={914}
                height={624}
              />
            </div>
            <h2>الساوي لنقل الأثاث</h2>
            <span>من بيتك لبيتك</span>
          </section>

          <nav className="footer-links" aria-label="روابط سريعة">
            <h2>روابط سريعة</h2>
            <a href="#home">الرئيسية</a>
            <a href="#services">خدماتنا</a>
            <a href="#gallery">أعمالنا</a>
            <a href="#how-it-works">طريقة العمل</a>
            <a href="#branches">فروعنا</a>
            <Link href="/booking">اطلب نقل</Link>
            <div className="footer-social">
              <a
                className="footer-social-link"
                href="https://www.facebook.com/share/1CWP6d8HqJ/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="صفحة الساوي على فيسبوك"
              >
                <FacebookIcon />
              </a>
              <a
                className="footer-social-link"
                href="https://www.tiktok.com/@alsawy_furniture_moving"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="حساب الساوي على تيك توك"
              >
                <TikTokIcon />
              </a>
              <a
                className="footer-social-link"
                href="https://whatsapp.com/channel/0029VbF29mjLI8YSw3CxAu3k"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="قناة الساوي على واتساب"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </nav>

          <section className="footer-branches">
            <h2>فروعنا</h2>
            {branches.map((branch) => (
              <div className="footer-branch" key={branch.name}>
                <h3>{branch.name}</h3>
                <ul>
                  {branch.phones.map((phone) => (
                    <li key={phone.number}>
                      <a
                        className="footer-phone"
                        href={`tel:${phone.number}`}
                        dir="ltr"
                      >
                        {phone.number}
                      </a>
                      <a
                        className="footer-whatsapp-link"
                        href={`https://wa.me/${phone.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`واتساب ${branch.name} ${phone.number}`}
                      >
                        واتساب
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

        </div>
        <div className="container footer-bottom">
          <small>
            © {currentYear} جميع الحقوق محفوظة لشركة الساوي.
          </small>
          <a href="#home">العودة إلى الأعلى ↑</a>
        </div>
      </footer>
    </main>
  );
}
