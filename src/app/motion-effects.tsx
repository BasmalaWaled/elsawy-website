"use client";

import { useEffect } from "react";

const revealGroups = [
  {
    selector:
      ".hero-content > .hero-kicker, .hero-content > h1, .hero-content > p, .hero-actions, .hero-proof",
    effect: "rise",
    stagger: true,
  },
  { selector: ".hero-image-frame", effect: "image", stagger: false },
  {
    selector: ".hero-image-caption, .hero-image-stamp",
    effect: "rise",
    stagger: true,
  },
  { selector: ".section-heading, .process-intro", effect: "rise", stagger: false },
  { selector: ".service-card", effect: "rise", stagger: true },
  { selector: ".process-step", effect: "rise", stagger: true },
  { selector: ".gallery-card", effect: "rise", stagger: true },
  { selector: ".gallery-image img", effect: "image", stagger: true },
  {
    selector: ".process-video-content, .process-video-frame",
    effect: "rise",
    stagger: true,
  },
  {
    selector:
      ".customer-video-heading > *, .customer-video-card, .customer-video-caption",
    effect: "rise",
    stagger: true,
  },
  { selector: ".review-card", effect: "rise", stagger: true },
  { selector: ".branch-card", effect: "rise", stagger: true },
  { selector: ".faq-item", effect: "rise", stagger: true },
  { selector: ".booking-intro, .booking-form", effect: "rise", stagger: true },
  {
    selector: ".contact-content > *, .footer-main > *, .footer-bottom",
    effect: "rise",
    stagger: true,
  },
];

export default function MotionEffects() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = new Set<HTMLElement>();

    for (const group of revealGroups) {
      document.querySelectorAll<HTMLElement>(group.selector).forEach((element, index) => {
        if (targets.has(element)) {
          return;
        }

        element.dataset.motionReveal = group.effect;
        if (group.stagger) {
          element.style.setProperty(
            "--motion-delay",
            `${Math.min(index, 4) * 75}ms`,
          );
        }
        targets.add(element);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.motionRevealed = "true";
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 },
    );

    document.documentElement.dataset.motionReady = "true";
    targets.forEach((element) => observer.observe(element));

    const heroImage = document.querySelector<HTMLElement>(".hero-image");
    const useParallax =
      heroImage && !window.matchMedia("(max-width: 760px)").matches;
    let animationFrame = 0;

    const updateParallax = () => {
      if (!heroImage) {
        return;
      }

      const bounds = heroImage.getBoundingClientRect();
      const offset = (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) * 0.035;
      heroImage.style.setProperty(
        "--hero-parallax",
        `${Math.max(-12, Math.min(12, offset))}px`,
      );
    };

    const handleScroll = () => {
      if (animationFrame === 0) {
        animationFrame = window.requestAnimationFrame(() => {
          updateParallax();
          animationFrame = 0;
        });
      }
    };

    if (useParallax) {
      updateParallax();
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-motion-ready");
      targets.forEach((element) => {
        delete element.dataset.motionReveal;
        delete element.dataset.motionRevealed;
        element.style.removeProperty("--motion-delay");
      });
      heroImage?.style.removeProperty("--hero-parallax");
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return null;
}
