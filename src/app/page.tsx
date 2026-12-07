
import Image from "next/image";
import BookingForm from "./booking-form";
import MobileMenu from "./mobile-menu";
import MotionEffects from "./motion-effects";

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

const gallery = [
  {
    src: "/images/company-image-03.jpg",
    alt: "تغليف المقتنيات والأثاث",
    title: "تغليف المقتنيات",
  },
  {
    src: "/images/company-image-04.jpg",
    alt: "تغليف وحماية الأثاث",
    title: "تغليف الأثاث",
  },
  {
    src: "/images/company-image-05.jpg",
    alt: "فك وتركيب الأثاث",
    title: "فك وتركيب الأثاث",
  },
  {
    src: "/images/company-image-02.jpg",
    alt: "الونش الهيدروليكي وسيارة نقل الأثاث",
    title: "الونش وسيارات النقل",
  },
];

const reviews = [
  { src: "/images/company-image-07.jpg", alt: "رأي العميل Hamada Gamal" },
  { src: "/images/company-image-08.jpg", alt: "رأي العميل Ahmed Abdelmksoud" },
  { src: "/images/company-image-09.jpg", alt: "رأي العميل هيثم المريوطي" },
  { src: "/images/company-image-10.jpg", alt: "رأي العميل Rony Monna" },
  { src: "/images/company-image-11.jpg", alt: "رأي العميل Amr Anwar" },
  { src: "/images/company-image-12.jpg", alt: "رأي أحد عملائنا" },
];

const branches = [
  {
    name: "فرع بني مزار",
    address: "طريق الساحة، خلف بنك تمويلي",
    phones: [
      { number: "01007150071", whatsapp: "201007150071" },
      { number: "01113055577", whatsapp: "201113055577" },
    ],
  },
  {
    name: "فرع مغاغة",
    address: "شارع الثورة العبور، أمام أسواق سيف",
    phones: [{ number: "01040533366", whatsapp: "201040533366" }],
  },
];

const movingSteps = [
  {
    number: "01",
    title: "نسمع تفاصيلك",
    description:
      "شاركنا عنواني الاستلام والتوصيل، طبيعة الأثاث، والخدمات التي تحتاجها.",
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

export default function Home() {
  return (
    <main>
      <MotionEffects />
      <div className="topline" />

      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#home" aria-label="الساوي لنقل الأثاث">
            <Image
              src="/images/company-image-01.webp"
              alt="شعار الساوي لنقل الأثاث"
              width={1536}
              height={1536}
              priority
            />
          </a>

          <nav className="desktop-nav" aria-label="القائمة الرئيسية">
            <a href="#home">الرئيسية</a>
            <a href="#services">خدماتنا</a>
            <a href="#how-it-works">طريقة العمل</a>
            <a href="#gallery">أعمالنا</a>
            <a href="#reviews">آراء العملاء</a>
            <a href="#branches">فروعنا</a>
          </nav>

          <a className="button button-orange nav-cta" href="#booking">
            احجز عملية النقل
          </a>

          <MobileMenu />
        </div>
      </header>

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
              <a className="button button-orange" href="#booking">
                ابدأ طلبك الآن
                <span aria-hidden="true">←</span>
              </a>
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
            <div className="hero-image-caption">
              <span className="caption-index">01 / 03</span>
              <span>رفع الأثاث إلى منزلك الجديد</span>
            </div>
            <div className="hero-image-stamp">
              <span>الساوي</span>
              <small>نقل الأثاث</small>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section section" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">خدماتنا</span>
            <h2>من التجهيز إلى الوصول</h2>
            <p>
              خدمات متكاملة لتجهيز الأثاث ونقله، مع مراعاة طبيعة كل قطعة ومكان
              النقل.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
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
            <a className="text-link" href="#booking">
              جهّز تفاصيل طلبك <span aria-hidden="true">←</span>
            </a>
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

      <section className="gallery-section section" id="gallery">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">من أعمالنا</span>
            <h2>التفاصيل تفرق</h2>
            <p>
              صور من أعمال التغليف والفك والتركيب واستخدام الونش الهيدروليكي.
            </p>
          </div>

          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure className="gallery-card" key={item.src}>
                <div className="gallery-image">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1536}
                    height={1024}
                  />
                </div>
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Moving Process Video */}
      <section className="process-video-section section" id="process-video">
        <div className="container process-video-grid">
          <div className="process-video-content">
            <span className="eyebrow">من أعمالنا</span>
            <h2>
              شاهد عملية نقل
              <span> متكاملة مع الساوي</span>
            </h2>
            <p>
              فيديو واحد يجمع مراحل العمل بداية من التغليف وفك الأثاث،
              مرورًا باستخدام الونش الهيدروليكي والتحميل، وحتى النقل.
            </p>

            <div className="process-tags">
              <span>تغليف الأثاث</span>
              <span>فك وتركيب</span>
              <span>ونش هيدروليكي</span>
              <span>سيارات نقل</span>
            </div>
          </div>

          <div className="process-video-frame">
            <video
              controls
              playsInline
              preload="metadata"
              aria-label="فيديو مراحل نقل الأثاث مع الساوي"
            >
              <source src="/videos/moving-process.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو.
            </video>
            <span className="video-frame-label">MOVING PROCESS</span>
          </div>
        </div>
      </section>

      {/* Customer Reviews Video */}
           <section className="customer-video-section section" id="customer-video">
         <div className="container">
          <div className="customer-video-heading">
            <div>
              <span className="eyebrow">ثقة عملائنا</span>
              <h2>تجارب حقيقية... وآراء من عملائنا</h2>
              <p>
                بنعتز بثقة كل عميل اختار الساوي، ودي مجموعة من تجارب وآراء
                عملائنا.
              </p>
            </div>
            <div className="customer-video-mark" aria-hidden="true">
              EL SAWY
              <span>CLIENT STORIES</span>
            </div>
          </div>

          <div className="customer-video-card">
            <div className="customer-video-player">
              <video
                controls
                playsInline
                preload="metadata"
                aria-label="فيديو آراء وتجارب عملاء الساوي"
              >
                <source src="/videos/customer-reviews.mp4" type="video/mp4" />
                متصفحك لا يدعم تشغيل الفيديو.
              </video>
            </div>

            <div className="customer-video-caption">
              <span className="caption-line" />
              <div>
                <h3>آراء وتجارب عملائنا</h3>
                <p>تجارب حقيقية من عملاء الساوي</p>
              </div>
            </div>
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

      <section className="contact-section" id="contact">
        <div className="container contact-content">
          <div>
            <span className="contact-kicker">تواصل مباشر</span>
            <h2>
              جاهز تبدأ؟
            </h2>
            <p>
              تواصل مع فرعك الأقرب لتنسيق تفاصيل نقل أثاثك داخل محافظة المنيا.
            </p>
          </div>

          <div className="contact-actions">
            <a className="button button-white" href="tel:01007150071">
              اتصل بفرع بني مزار
            </a>
            <a className="button button-white" href="tel:01040533366">
              اتصل بفرع مغاغة
            </a>
            <a
              className="button button-whatsapp"
              href="https://wa.me/201007150071"
              target="_blank"
              rel="noreferrer"
            >
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Image
              src="/images/company-image-13.webp"
              alt="شعار الساوي لنقل الأثاث"
              width={1536}
              height={1536}
            />
            <p>الساوي لنقل الأثاث</p>
            <span>من بيتك لبيتك</span>
          </div>
          <div className="footer-links">
            <h2>روابط سريعة</h2>
            <a href="#services">خدماتنا</a>
            <a href="#gallery">أعمالنا</a>
            <a href="#branches">فروعنا</a>
            <a href="#booking">طلب نقل أثاث</a>
          </div>
          <div className="footer-branches">
            <h2>تواصل مع فروعنا</h2>
            <a href="tel:01007150071" dir="ltr">
              بني مزار · 01007150071
            </a>
            <a href="tel:01113055577" dir="ltr">
              بني مزار · 01113055577
            </a>
            <a href="tel:01040533366" dir="ltr">
              مغاغة · 01040533366
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <small>© 2026 جميع الحقوق محفوظة لشركة الساوي.</small>
          <a href="#home">العودة إلى الأعلى ↑</a>
        </div>
      </footer>
    </main>
  );
}
