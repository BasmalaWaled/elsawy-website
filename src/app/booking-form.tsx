"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  bookingServiceOptions,
  bookingServiceTypes,
  buildWhatsAppUrl,
  createBookingRequest,
  emptyBookingDraft,
  getBookingValidationError,
  getValidFloors,
  isBookingServiceType,
  liftingMethods,
  normalizeBookingDraft,
  pickupLocations,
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
  const [draft, setDraft] = useState<BookingDraft>(() =>
    normalizeBookingDraft(initialValues),
  );
  const [formError, setFormError] = useState("");

  function updateDraft(updates: Partial<BookingDraft>) {
    const nextDraft = { ...draft, ...updates };
    setDraft(nextDraft);
    onDraftChange?.(nextDraft);
    setFormError("");
  }

  function handleServiceChange(
    event: ChangeEvent<HTMLInputElement>,
    value: string,
  ) {
    const services = event.target.checked
      ? [...draft.services, value]
      : draft.services.filter((service) => service !== value);

    updateDraft({ services });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = getBookingValidationError(draft);
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const request = createBookingRequest(draft);

    if (!request) {
      setFormError("تعذر تجهيز الطلب. يرجى مراجعة البيانات المدخلة.");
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
              value={draft.name}
              name="name"
              onChange={(event) => updateDraft({ name: event.target.value })}
              placeholder="اكتب اسمك"
              required
            />
          </label>
          <label className="form-field">
            <span>رقم الموبايل <b aria-hidden="true">*</b></span>
            <input
              autoComplete="tel"
              value={draft.phone}
              inputMode="tel"
              name="phone"
              onChange={(event) => updateDraft({ phone: event.target.value })}
              placeholder="أدخل رقم الموبايل"
              required
              type="tel"
            />
          </label>
        </div>
      </BookingFormSection>

      <BookingFormSection number="02" title="إيه الخدمة اللي محتاجها؟">
        <fieldset className="booking-type-fieldset">
          <legend className="booking-type-legend">
            اختر نوع الخدمة <b aria-hidden="true">*</b>
          </legend>
          <div className="booking-type-options">
            {bookingServiceTypes.map((option) => (
              <label className="booking-type-option" key={option.value}>
                <input
                  checked={draft.serviceType === option.value}
                  name="serviceType"
                  onChange={(event) => {
                    if (isBookingServiceType(event.target.value)) {
                      updateDraft({ serviceType: event.target.value });
                    }
                  }}
                  required
                  type="radio"
                  value={option.value}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </BookingFormSection>

      {draft.serviceType === "lifting" ||
      draft.serviceType === "both" ? (
        <BookingFormSection number="03" title="بيانات الرفع">
          <div className="form-grid">
            <label className="form-field">
              <span>مكان الرفع <b aria-hidden="true">*</b></span>
              <select
                value={draft.pickupLocation}
                name="pickupLocation"
                onChange={(event) =>
                  updateDraft({ pickupLocation: event.target.value })
                }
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
            <label className="form-field">
              <span>طريقة الرفع <b aria-hidden="true">*</b></span>
              <select
                value={draft.pickupElevator}
                name="pickupElevator"
                onChange={(event) =>
                  updateDraft({
                    pickupElevator: event.target.value,
                    pickupFloor: "",
                  })
                }
                required
              >
                <option disabled value="">
                  اختر طريقة الرفع
                </option>
                {liftingMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>عنوان الرفع <b aria-hidden="true">*</b></span>
              <input
                autoComplete="street-address"
                value={draft.pickupAddress}
                name="pickupAddress"
                onChange={(event) =>
                  updateDraft({ pickupAddress: event.target.value })
                }
                placeholder="المنطقة، الشارع، وأقرب علامة مميزة"
                required
              />
            </label>
            <label className="form-field">
              <span>الدور عند الرفع <b aria-hidden="true">*</b></span>
              <select
                disabled={!draft.pickupElevator}
                value={draft.pickupFloor}
                name="pickupFloor"
                onChange={(event) =>
                  updateDraft({ pickupFloor: event.target.value })
                }
                required
              >
                <option disabled value="">
                  اختر الدور
                </option>
                {getValidFloors(draft.pickupElevator).map((floor) => (
                  <option key={floor} value={floor}>
                    {floor}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </BookingFormSection>
      ) : null}

      {draft.serviceType === "unloading" ||
      draft.serviceType === "both" ? (
        <BookingFormSection number="04" title="بيانات الإنزال">
          <div className="form-grid">
            <label className="form-field">
              <span>مكان الإنزال <b aria-hidden="true">*</b></span>
              <select
                value={draft.deliveryLocation}
                name="deliveryLocation"
                onChange={(event) =>
                  updateDraft({ deliveryLocation: event.target.value })
                }
                required
              >
                <option disabled value="">
                  اختر مكان الإنزال
                </option>
                {pickupLocations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>طريقة الإنزال <b aria-hidden="true">*</b></span>
              <select
                value={draft.deliveryElevator}
                name="deliveryElevator"
                onChange={(event) =>
                  updateDraft({
                    deliveryElevator: event.target.value,
                    deliveryFloor: "",
                  })
                }
                required
              >
                <option disabled value="">
                  اختر طريقة الإنزال
                </option>
                {liftingMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>عنوان الإنزال <b aria-hidden="true">*</b></span>
              <input
                autoComplete="street-address"
                value={draft.deliveryAddress}
                name="deliveryAddress"
                onChange={(event) =>
                  updateDraft({ deliveryAddress: event.target.value })
                }
                placeholder="المنطقة، الشارع، وأقرب علامة مميزة"
                required
              />
            </label>
            <label className="form-field">
              <span>الدور عند الإنزال <b aria-hidden="true">*</b></span>
              <select
                disabled={!draft.deliveryElevator}
                value={draft.deliveryFloor}
                name="deliveryFloor"
                onChange={(event) =>
                  updateDraft({ deliveryFloor: event.target.value })
                }
                required
              >
                <option disabled value="">
                  اختر الدور
                </option>
                {getValidFloors(draft.deliveryElevator).map((floor) => (
                  <option key={floor} value={floor}>
                    {floor}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </BookingFormSection>
      ) : null}

      <BookingFormSection number="05" title="تفاصيل الأثاث">
        <div className="form-grid">
          <label className="form-field form-field-wide">
            <span>قطع الأثاث المطلوب نقلها <b aria-hidden="true">*</b></span>
            <textarea
              value={draft.items}
              name="items"
              onChange={(event) => updateDraft({ items: event.target.value })}
              placeholder="اكتب قطع الأثاث المطلوب نقلها"
              required
              rows={3}
            />
          </label>
        </div>
      </BookingFormSection>

      <BookingFormSection number="06" title="الخدمات">
        <fieldset className="service-fieldset">
          <legend>الخدمات الإضافية المطلوبة (اختياري)</legend>
          <div className="service-options">
            {bookingServiceOptions.map((option) => (
              <label className="service-option" key={option.value}>
                <input
                  checked={draft.services.includes(option.value)}
                  name="services"
                  onChange={(event) =>
                    handleServiceChange(event, option.value)
                  }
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
          <label className="form-field form-field-wide">
            <span>ملاحظات إضافية</span>
            <textarea
              value={draft.notes}
              name="notes"
              onChange={(event) => updateDraft({ notes: event.target.value })}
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
