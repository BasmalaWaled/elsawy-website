type MobileActionBarProps = {
  currentPage: "home" | "work" | "booking";
  primaryAction?: MobilePrimaryAction;
  contactPhoneHref?: string;
  whatsappHref?: string;
};

type MobilePrimaryAction =
  | { label: string; formId: string }
  | { label: string; href: string; openInNewTab?: boolean };

export default function MobileActionBar({
  currentPage,
  primaryAction,
  contactPhoneHref,
  whatsappHref,
}: MobileActionBarProps) {
  const action = primaryAction ?? {
    label: "احجز عملية النقل",
    href: currentPage === "home" ? "/booking" : "/#booking",
  };
  const phoneHref =
    contactPhoneHref ??
    (currentPage === "booking" ? undefined : "tel:01007150071");
  const contactWhatsappHref =
    whatsappHref ??
    (currentPage === "booking" ? undefined : "https://wa.me/201007150071");

  return (
    <nav className="mobile-action-bar" aria-label="إجراءات سريعة">
      {"formId" in action ? (
        <button
          className="mobile-action-booking"
          form={action.formId}
          type="submit"
        >
          {action.label}
        </button>
      ) : (
        <a
          className="mobile-action-booking"
          href={action.href}
          rel={action.openInNewTab ? "noopener noreferrer" : undefined}
          target={action.openInNewTab ? "_blank" : undefined}
        >
          {action.label}
        </a>
      )}
      {phoneHref ? (
        <a
          className="mobile-action-icon"
          href={phoneHref}
          aria-label="اتصل بالفرع المختار"
        >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M6.5 3.5 4 6c-.7.7.4 3.5 3.5 6.5s5.8 4.2 6.5 3.5l2.5-2.5 3 1.5-1 3.5c-.3.9-1.7 1.3-2.8 1-3.1-.7-6.4-2.8-9.3-5.7S1.4 7.6.7 4.5c-.3-1.1.1-2.5 1-2.8l3.5-1 1.3 2.8Z" />
        </svg>
        </a>
      ) : null}
      {contactWhatsappHref ? (
        <a
          className="mobile-action-icon"
          href={contactWhatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="تواصل عبر واتساب"
        >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z" />
          <path d="M9 8.5c.3-.5.6-.5.9-.5l.6 1.5-.7.9c.4.8 1.1 1.5 1.9 1.9l.9-.7 1.5.6c0 .3 0 .6-.5.9-.5.4-1.1.6-2 .2a7.5 7.5 0 0 1-3.1-2.4c-.5-.8-.8-1.6-.5-2.4.2-.4.5-.8 1-.9Z" />
        </svg>
        </a>
      ) : null}
    </nav>
  );
}
