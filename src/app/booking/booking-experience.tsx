"use client";

import { useState } from "react";
import BookingForm from "../booking-form";
import MobileActionBar from "../mobile-action-bar";
import {
  buildWhatsAppUrl,
  createBookingDraftFromRequest,
  emptyBookingDraft,
  getBookingBranchForDetails,
  getBookingServiceTypeLabel,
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
  const branch = getBookingBranchForDetails(activeDetails);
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
                setDraft(createBookingDraftFromRequest(request));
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
                setDraft(createBookingDraftFromRequest(submittedRequest));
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
  branch: ReturnType<typeof getBookingBranchForDetails>;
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
  const branch = getBookingBranchForDetails(request);

  if (!branch) {
    throw new Error("Cannot show confirmation without a valid pickup location.");
  }

  const services = request.services.length
    ? request.services.join("، ")
    : "لا توجد خدمات إضافية مختارة";

  return (
    <>
      <BookingPageHeading
        breadcrumb="القسم 05 / تأكيد الطلب"
        description="تم تجهيز تفاصيل طلبك ورسالة واتساب لمراجعتها وإرسالها إلى الفرع المسؤول تلقائياً."
        title="طلبك جاهز على واتساب"
      />
      <BookingProgress currentStep={2} />
      <div className="booking-page-layout booking-confirmation-layout">
        <section
          className="booking-confirmation-details"
          aria-labelledby="booking-confirmation-details-heading"
        >
          <h2 id="booking-confirmation-details-heading">ملخص تفاصيل النقل</h2>
          <div className="booking-confirmation-group">
            <h3>بيانات العميل والأثاث</h3>
            <dl className="booking-details-list">
              <BookingDetail label="الاسم" value={request.name} />
              <BookingDetail label="رقم الموبايل" value={request.phone} />
              <BookingDetail
                label="نوع الخدمة"
                value={getBookingServiceTypeLabel(request.serviceType)}
              />
              <BookingDetail label="قطع الأثاث" value={request.items} />
              <BookingDetail label="الخدمات الإضافية" value={services} />
              {request.movingDate ? (
                <BookingDetail
                  label="موعد النقل المفضل"
                  value={request.movingDate}
                />
              ) : null}
              <BookingDetail
                label="ملاحظات إضافية"
                value={request.notes || "لا توجد"}
              />
            </dl>
          </div>
          {request.serviceType === "lifting" ||
          request.serviceType === "both" ? (
            <div className="booking-confirmation-group">
              <h3>بيانات الرفع</h3>
              <dl className="booking-details-list">
                <BookingDetail
                  label="مكان الرفع"
                  value={request.pickupLocation}
                />
                <BookingDetail
                  label="طريقة الرفع"
                  value={request.pickupElevator}
                />
                <BookingDetail
                  label="عنوان الرفع"
                  value={request.pickupAddress}
                />
                <BookingDetail
                  label="الدور عند الرفع"
                  value={request.pickupFloor}
                />
              </dl>
            </div>
          ) : null}
          {request.serviceType === "unloading" ||
          request.serviceType === "both" ? (
            <div className="booking-confirmation-group">
              <h3>بيانات الإنزال</h3>
              <dl className="booking-details-list">
                <BookingDetail
                  label="مكان الإنزال"
                  value={request.deliveryLocation}
                />
                <BookingDetail
                  label="طريقة الإنزال"
                  value={request.deliveryElevator}
                />
                <BookingDetail
                  label="عنوان الإنزال"
                  value={request.deliveryAddress}
                />
                <BookingDetail
                  label="الدور عند الإنزال"
                  value={request.deliveryFloor}
                />
              </dl>
            </div>
          ) : null}
        </section>

        <aside
          className="booking-summary-card booking-confirmation-card"
          aria-labelledby="booking-send-heading"
        >
          <span className="booking-summary-kicker">الفرع المسؤول تلقائياً</span>
          <h2 id="booking-send-heading">{branch.name}</h2>
          <p className="booking-branch-phones">
            الهاتف: {branch.phones.map((phone) => phone.number).join(" · ")}
          </p>
          <p className="booking-branch-phones">
            واتساب: {branch.phones.map((phone) => phone.whatsapp).join(" · ")}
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
  branch: ReturnType<typeof getBookingBranchForDetails>;
  draft: BookingDraft;
}) {
  const rows = [
    { label: "الاسم", value: draft.name },
    { label: "رقم الموبايل", value: draft.phone },
    {
      label: "نوع الخدمة",
      value: draft.serviceType
        ? getBookingServiceTypeLabel(draft.serviceType)
        : "",
    },
    ...(draft.serviceType === "lifting" || draft.serviceType === "both"
      ? [
          { label: "مكان الرفع", value: draft.pickupLocation },
          { label: "طريقة الرفع", value: draft.pickupElevator },
          { label: "عنوان الرفع", value: draft.pickupAddress },
          { label: "الدور عند الرفع", value: draft.pickupFloor },
        ]
      : []),
    ...(draft.serviceType === "unloading" || draft.serviceType === "both"
      ? [
          { label: "مكان الإنزال", value: draft.deliveryLocation },
          { label: "طريقة الإنزال", value: draft.deliveryElevator },
          { label: "عنوان الإنزال", value: draft.deliveryAddress },
          { label: "الدور عند الإنزال", value: draft.deliveryFloor },
        ]
      : []),
    { label: "الفرع المسؤول", value: branch?.name ?? "اختر مكان الخدمة" },
    { label: "قطع الأثاث", value: draft.items },
    {
      label: "الخدمات",
      value: draft.services.length
        ? draft.services.join("، ")
        : "لا توجد خدمات إضافية مختارة",
    },
    ...(draft.movingDate
      ? [{ label: "موعد النقل المفضل", value: draft.movingDate }]
      : []),
    { label: "ملاحظات إضافية", value: draft.notes || "لا توجد" },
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
