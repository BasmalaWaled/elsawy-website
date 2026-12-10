"use client";

import { useState } from "react";
import BookingForm from "../booking-form";
import MobileActionBar from "../mobile-action-bar";
import {
  branchesById,
  buildWhatsAppUrl,
  emptyBookingDraft,
  getBookingBranch,
  type BookingDraft,
  type BookingRequest,
} from "../booking-data";

const steps = [
  { number: "01", label: "تجهيز الطلب" },
  { number: "02", label: "الإرسال عبر واتساب" },
];

export default function BookingExperience() {
  const [draft, setDraft] = useState<BookingDraft>(emptyBookingDraft);
  const [request, setRequest] = useState<BookingRequest | null>(null);
  const activeDetails = request ?? draft;
  const branch = getBookingBranch(activeDetails.branchId);
  const whatsappUrl = request ? buildWhatsAppUrl(request) : undefined;
  const primaryAction = request
    ? {
        label: "ابعت الطلب على واتساب",
        href: whatsappUrl ?? "/booking",
        openInNewTab: true,
      }
    : { label: "تأكيد الطلب", formId: "booking-form" };

  return (
    <>
      <main className="booking-page" id="booking-page">
        <div className="container booking-page-container">
          {request && whatsappUrl ? (
            <BookingConfirmation
              onEdit={() => {
                setDraft(request);
                setRequest(null);
              }}
              request={request}
              whatsappUrl={whatsappUrl}
            />
          ) : (
            <BookingFormScreen
              branch={branch}
              draft={draft}
              onBookingReady={(submittedRequest) => {
                setDraft(submittedRequest);
                setRequest(submittedRequest);
              }}
              onDraftChange={setDraft}
            />
          )}
        </div>
      </main>
      <MobileActionBar
        contactPhoneHref={branch ? `tel:${branch.phones[0].number}` : undefined}
        currentPage="booking"
        primaryAction={primaryAction}
        whatsappHref={
          branch ? `https://wa.me/${branch.phones[0].whatsapp}` : undefined
        }
      />
    </>
  );
}

function BookingFormScreen({
  branch,
  draft,
  onBookingReady,
  onDraftChange,
}: {
  branch: ReturnType<typeof getBookingBranch>;
  draft: BookingDraft;
  onBookingReady: (request: BookingRequest) => void;
  onDraftChange: (draft: BookingDraft) => void;
}) {
  return (
    <>
      <BookingPageHeading
        breadcrumb="القسم 04 / اطلب نقل"
        description="املأ البيانات التي تعرفها، وسنجهز لك رسالة واتساب مرتبة لإرسالها إلى الفرع الأقرب إليك."
        title="اطلب نقل"
      />
      <BookingProgress currentStep={1} />
      <div className="booking-page-layout">
        <BookingForm
          id="booking-form"
          initialValues={draft}
          onBookingReady={onBookingReady}
          onDraftChange={onDraftChange}
          submitLabel="تأكيد الطلب"
        />
        <BookingSummary branch={branch} draft={draft} />
      </div>
    </>
  );
}

function BookingConfirmation({
  onEdit,
  request,
  whatsappUrl,
}: {
  onEdit: () => void;
  request: BookingRequest;
  whatsappUrl: string;
}) {
  const branch = branchesById[request.branchId];
  const services = request.services.length
    ? request.services.join("، ")
    : "لا توجد خدمات إضافية مختارة";

  return (
    <>
      <BookingPageHeading
        breadcrumb="القسم 05 / تأكيد الطلب"
        description="تم تجهيز تفاصيل طلبك ورسالة واتساب لمراجعتها وإرسالها إلى الفرع الذي اخترته."
        title="طلبك جاهز على واتساب"
      />
      <BookingProgress currentStep={2} />
      <div className="booking-page-layout booking-confirmation-layout">
        <section
          className="booking-confirmation-details"
          aria-labelledby="booking-confirmation-details-heading"
        >
          <h2 id="booking-confirmation-details-heading">ملخص تفاصيل النقل</h2>
          <dl className="booking-details-list">
            <BookingDetail label="الاسم" value={request.name} />
            <BookingDetail label="رقم الموبايل" value={request.phone} />
            <BookingDetail
              label="مكان الرفع / المدينة"
              value={request.pickupLocation}
            />
            <BookingDetail
              label="عنوان الاستلام"
              value={`${request.pickupAddress} — ${request.pickupFloor} — مصعد: ${request.pickupElevator}`}
            />
            <BookingDetail
              label="عنوان التوصيل"
              value={`${request.deliveryAddress} — ${request.deliveryFloor} — مصعد: ${request.deliveryElevator}`}
            />
            <BookingDetail label="قطع الأثاث" value={request.items} />
            <BookingDetail label="الخدمات الإضافية" value={services} />
            <BookingDetail
              label="موعد النقل المفضل"
              value={request.movingDate || "لم يحدد"}
            />
            <BookingDetail
              label="ملاحظات إضافية"
              value={request.notes || "لا توجد"}
            />
          </dl>
        </section>

        <aside
          className="booking-summary-card booking-confirmation-card"
          aria-labelledby="booking-send-heading"
        >
          <span className="booking-summary-kicker">الفرع المختار</span>
          <h2 id="booking-send-heading">{branch.name}</h2>
          <p className="booking-branch-phones">
            {branch.phones.map((phone) => phone.number).join(" · ")}
          </p>
          <div className="booking-not-sent-note" role="status">
            هذا الطلب لم يُرسل بعد ولم يتم تأكيد موعد النقل. أرسل الرسالة عبر
            واتساب، وسيؤكد الفرع الموعد معك.
          </div>
          <p className="booking-service-note booking-service-note-confirmation">
            الخدمات الإضافية اختيارية وقد تكون لها تكلفة منفصلة عن خدمة النقل
            الأساسية.
          </p>
          <a
            className="button button-orange booking-whatsapp-button"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            ابعت الطلب على واتساب
          </a>
          <button
            className="booking-edit-button"
            onClick={onEdit}
            type="button"
          >
            تعديل البيانات
          </button>
        </aside>
      </div>
    </>
  );
}

function BookingPageHeading({
  breadcrumb,
  description,
  title,
}: {
  breadcrumb: string;
  description: string;
  title: string;
}) {
  return (
    <header className="booking-page-heading">
      <div>
        <p className="booking-page-breadcrumb">{breadcrumb}</p>
        <h1>{title}</h1>
      </div>
      <p className="booking-page-description">{description}</p>
    </header>
  );
}

function BookingProgress({ currentStep }: { currentStep: 1 | 2 }) {
  return (
    <nav className="booking-progress" aria-label="خطوات الطلب">
      <ol>
        {steps.map((step, index) => {
          const number = index + 1;
          const isComplete = number < currentStep;
          const isCurrent = number === currentStep;

          return (
            <li
              aria-current={isCurrent ? "step" : undefined}
              className={
                isCurrent
                  ? "is-current"
                  : isComplete
                    ? "is-complete"
                    : ""
              }
              key={step.number}
            >
              <span className="booking-progress-number">{step.number}</span>
              <span className="booking-progress-label">{step.label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function BookingSummary({
  branch,
  draft,
}: {
  branch: ReturnType<typeof getBookingBranch>;
  draft: BookingDraft;
}) {
  const rows = [
    { label: "الاسم", value: draft.name },
    { label: "رقم الموبايل", value: draft.phone },
    { label: "مكان الرفع", value: draft.pickupLocation },
    {
      label: "عنوان الاستلام",
      value: [draft.pickupAddress, draft.pickupFloor].filter(Boolean).join(" — "),
    },
    {
      label: "عنوان التوصيل",
      value: [draft.deliveryAddress, draft.deliveryFloor]
        .filter(Boolean)
        .join(" — "),
    },
    {
      label: "الخدمات",
      value: draft.services.length
        ? draft.services.join("، ")
        : "لا توجد خدمات إضافية مختارة",
    },
    { label: "الموعد", value: draft.movingDate || "لم يحدد بعد" },
    { label: "الفرع", value: branch?.name ?? "اختر الفرع" },
  ];

  return (
    <aside
      className="booking-summary-card"
      aria-labelledby="booking-summary-heading"
    >
      <h2 id="booking-summary-heading">ملخص الطلب</h2>
      <dl className="booking-summary-list">
        {rows.map((row) => (
          <BookingDetail
            key={row.label}
            label={row.label}
            value={row.value || "—"}
          />
        ))}
      </dl>
      {branch ? (
        <div className="booking-summary-branch">
          <span>أرقام الفرع</span>
          <b dir="ltr">
            {branch.phones.map((phone) => phone.number).join(" · ")}
          </b>
        </div>
      ) : null}
      <p className="booking-summary-disclaimer">
        طلبك غير مؤكد حتى ترسل الرسالة ويؤكد الفرع الموعد.
      </p>
    </aside>
  );
}

function BookingDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="booking-detail">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
