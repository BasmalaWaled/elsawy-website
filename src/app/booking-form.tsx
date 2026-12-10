"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  bookingServiceOptions,
  branches,
  buildWhatsAppUrl,
  createBookingRequest,
  emptyBookingDraft,
  floorOptions,
  pickupLocations,
  readBookingDraft,
  type BookingDraft,
  type BookingRequest,
} from "./booking-data";

type BookingFormProps = {
  id?: string;
  initialValues?: BookingDraft;
  onDraftChange?: (draft: BookingDraft) => void;
  onBookingReady?: (request: BookingRequest) => void;
  submitLabel?: string;
};

export default function BookingForm({
  id = "booking-form",
  initialValues = emptyBookingDraft,
  onDraftChange,
  onBookingReady,
  submitLabel = "إرسال تفاصيل الطلب عبر واتساب",
}: BookingFormProps) {
  const [formError, setFormError] = useState("");

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    setFormError("");
    onDraftChange?.(readBookingDraft(new FormData(event.currentTarget)));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const draft = readBookingDraft(new FormData(event.currentTarget));
    const request = createBookingRequest(draft);

    onDraftChange?.(draft);
    if (!request) {
      setFormError("يرجى اختيار الفرع المسؤول عن الطلب.");
      return;
    }

    setFormError("");
    if (onBookingReady) {
      onBookingReady(request);
      return;
    }

    window.open(buildWhatsAppUrl(request), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      className="booking-form"
      id={id}
      onChange={handleChange}
      onSubmit={handleSubmit}
    >
      <div className="form-heading">
        <span>نموذج طلب النقل</span>
        <p>الحقول المعلّمة بنجمة مطلوبة</p>
      </div>

      <BookingFormSection number="01" title="بيانات التواصل">
        <div className="form-grid">
          <label className="form-field">
            <span>الاسم <b aria-hidden="true">*</b></span>
            <input
              autoComplete="name"
              defaultValue={initialValues.name}
              name="name"
              placeholder="اكتب اسمك"
              required
            />
          </label>
          <label className="form-field">
            <span>رقم الموبايل <b aria-hidden="true">*</b></span>
            <input
              autoComplete="tel"
              defaultValue={initialValues.phone}
              inputMode="tel"
              name="phone"
              placeholder="أدخل رقم الموبايل"
              required
              type="tel"
            />
          </label>
        </div>
      </BookingFormSection>

      <BookingFormSection number="02" title="تفاصيل النقل">
        <div className="form-grid">
          <label className="form-field">
            <span>مكان الرفع / المدينة <b aria-hidden="true">*</b></span>
            <select
              defaultValue={initialValues.pickupLocation}
              name="pickupLocation"
              required
            >
              <option disabled value="">
                اختر مكان الرفع
              </option>
              {pickupLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field form-field-wide">
            <span>عنوان الاستلام <b aria-hidden="true">*</b></span>
            <input
              autoComplete="street-address"
              defaultValue={initialValues.pickupAddress}
              name="pickupAddress"
              placeholder="المنطقة، الشارع، وأقرب علامة مميزة"
              required
            />
          </label>
          <label className="form-field">
            <span>الدور عند الاستلام <b aria-hidden="true">*</b></span>
            <select
              defaultValue={initialValues.pickupFloor}
              name="pickupFloor"
              required
            >
              <option disabled value="">
                اختر الدور
              </option>
              {floorOptions.map((floor) => (
                <option key={floor} value={floor}>
                  {floor}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span>الدور عند التوصيل <b aria-hidden="true">*</b></span>
            <select
              defaultValue={initialValues.deliveryFloor}
              name="deliveryFloor"
              required
            >
              <option disabled value="">
                اختر الدور
              </option>
              {floorOptions.map((floor) => (
                <option key={floor} value={floor}>
                  {floor}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field form-field-wide">
            <span>قطع الأثاث المطلوب نقلها <b aria-hidden="true">*</b></span>
            <textarea
              defaultValue={initialValues.items}
              name="items"
              placeholder="اكتب قطع الأثاث المطلوب نقلها"
              required
              rows={3}
            />
          </label>
        </div>
      </BookingFormSection>

      <BookingFormSection number="03" title="الخدمات">
        <fieldset className="service-fieldset">
          <legend>الخدمات الإضافية المطلوبة (اختياري)</legend>
          <div className="service-options">
            {bookingServiceOptions.map((option) => (
              <label className="service-option" key={option.value}>
                <input
                  defaultChecked={initialValues.services.includes(option.value)}
                  name="services"
                  type="checkbox"
                  value={option.value}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          <p className="booking-service-note">
            الخدمات الإضافية اختيارية وقد تكون لها تكلفة منفصلة عن خدمة النقل
            الأساسية.
          </p>
        </fieldset>

        <div className="form-grid">
          <label className="form-field">
            <span>الفرع المسؤول <b aria-hidden="true">*</b></span>
            <select defaultValue={initialValues.branchId} name="branch" required>
              <option disabled value="">
                اختر الفرع المسؤول
              </option>
              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field form-field-wide">
            <span>ملاحظات إضافية</span>
            <textarea
              defaultValue={initialValues.notes}
              name="notes"
              placeholder="أي تفاصيل أخرى تساعدنا في تنسيق عملية النقل"
              rows={3}
            />
          </label>
        </div>
      </BookingFormSection>

      {formError ? (
        <p className="booking-form-error" role="alert">
          {formError}
        </p>
      ) : null}
      <button className="button button-orange form-submit" type="submit">
        {submitLabel}
        <span aria-hidden="true">←</span>
      </button>
      <p className="form-privacy">
        ستتم مراجعة تفاصيل الطلب ثم إرسالها بنفسك عبر واتساب. لا يُعد موعد النقل
        مؤكداً إلا بعد رد الفرع.
      </p>
    </form>
  );
}

function BookingFormSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="booking-form-section">
      <h2 className="booking-form-section-heading">
        <span>{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
