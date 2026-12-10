import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./mobile-menu";

type SiteHeaderProps = {
  currentPage: "home" | "work" | "booking";
};

export default function SiteHeader({ currentPage }: SiteHeaderProps) {
  const isHome = currentPage === "home";
  const homeHref = (section: string) =>
    isHome ? `#${section}` : `/#${section}`;

  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href={homeHref("home")} aria-label="الساوي لنقل الأثاث">
          <Image
            src="/images/company-image-01.webp"
            alt="شعار الساوي لنقل الأثاث"
            width={1536}
            height={1536}
            priority
          />
        </a>

        <nav className="desktop-nav" aria-label="القائمة الرئيسية">
          <a href={homeHref("home")} aria-current={isHome ? "page" : undefined}>
            الرئيسية
          </a>
          <a href={homeHref("services")}>خدماتنا</a>
          <a href={homeHref("how-it-works")}>طريقة العمل</a>
          <a
            href={homeHref("gallery")}
            aria-current={currentPage === "work" ? "page" : undefined}
          >
            أعمالنا
          </a>
          <a href={homeHref("reviews")}>آراء العملاء</a>
          <a href={homeHref("branches")}>فروعنا</a>
        </nav>

        <div className="header-actions">
          <a className="header-phone" href="tel:01007150071" dir="ltr">
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M4.2 2.5 2.8 4c-.5.5.3 2.5 2.5 4.7S9.5 11.7 10 11.2l1.5-1.4 2.2 1.1-.7 2.5c-.2.6-1.2.9-2 .7-2.2-.5-4.6-2-6.7-4.1S.7 5.5.2 3.3c-.2-.8.1-1.8.7-2L3.4.6l.8 1.9Z" />
            </svg>
            01007150071
          </a>
          <Link
            className="button button-orange nav-cta"
            href="/booking"
            aria-current={currentPage === "booking" ? "page" : undefined}
          >
            احجز عملية النقل
          </Link>
        </div>

        <MobileMenu currentPage={currentPage} />
      </div>
    </header>
  );
}
