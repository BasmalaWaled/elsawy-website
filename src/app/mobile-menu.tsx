"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const subscribeToMounted = () => () => {};
const getMountedSnapshot = () => true;
const getServerSnapshot = () => false;

const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#services", label: "خدماتنا" },
  { href: "#how-it-works", label: "طريقة العمل" },
  { href: "#gallery", label: "أعمالنا" },
  { href: "#reviews", label: "آراء العملاء" },
  { href: "#branches", label: "فروعنا" },
  { href: "#faq", label: "الأسئلة الشائعة" },
  { href: "#booking", label: "احجز عملية النقل" },
  { href: "#contact", label: "تواصل معنا" },
];

type MobileMenuProps = {
  currentPage?: "home" | "work" | "booking";
};

export default function MobileMenu({
  currentPage = "home",
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isMounted = useSyncExternalStore(
    subscribeToMounted,
    getMountedSnapshot,
    getServerSnapshot,
  );
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) {
        return;
      }

      if (
        !drawerRef.current?.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 1051px)").matches) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <>
      <div className="mobile-menu">
        <button
          ref={toggleRef}
          className="mobile-menu-toggle"
          type="button"
          aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-controls="mobile-navigation-drawer"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          ☰
        </button>
      </div>

      {isMounted &&
        createPortal(
          <>
            <button
              className={`mobile-menu-overlay${isOpen ? " is-open" : ""}`}
              type="button"
              aria-label="إغلاق القائمة"
              aria-hidden={!isOpen}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setIsOpen(false)}
            />
            <nav
              ref={drawerRef}
              id="mobile-navigation-drawer"
              className={`mobile-menu-drawer${isOpen ? " is-open" : ""}`}
              aria-label="قائمة الهاتف"
              aria-hidden={!isOpen}
            >
              {links.map(({ href, label }) => {
                const target =
                  href === "#booking"
                    ? currentPage === "booking"
                      ? "#booking-page"
                      : "/booking"
                    : currentPage === "home"
                      ? href
                      : `/${href}`;

                return (
                  <a
                    key={href}
                    href={target}
                    aria-current={
                      (currentPage === "work" && href === "#gallery") ||
                      (currentPage === "home" && href === "#home") ||
                      (currentPage === "booking" && href === "#booking")
                        ? "page"
                        : undefined
                    }
                    onClick={() => setIsOpen(false)}
                  >
                      {label}
                  </a>
                );
              })}
            </nav>
          </>,
          document.body,
        )}
    </>
  );
}
