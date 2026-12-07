"use client";

import type { FormEvent } from "react";

const serviceOptions = [
  { value: "تغليف الأثاث", label: "تغليف الأثاث" },
  { value: "فك الأثاث", label: "فك الأثاث" },
  { value: "تركيب الأثاث", label: "تركيب الأثاث" },
  { value: "ونش هيدروليكي", label: "ونش هيدروليكي" },
  { value: "سيارة نقل", label: "سيارة نقل" },
];

const pickupFloors = [
  "أرضي",
  "الأول",
  "الثاني",
  "الثالث",
  "الرابع",
  "الخامس",
  "السادس",
  "السابع",
  "الثامن",
  "التاسع",
  "العاشر",
  "الحادي عشر",
  "الثاني عشر",
];

const pickupLocations = ["مغاغة", "سمالوط", "بني مزار", "القاهرة", "الجيزة"];

const branches = [
  { label: "فرع بني مزار", phone: "201007150071" },
  { label: "فرع مغاغة", phone: "201040533366" },
];

function getValue(data: FormData, key: string, fallback = "لم يحدد") {
  const value = data.get(key);
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

export default function BookingForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const selectedServices = data
      .getAll("services")
      .filter((value): value is string => typeof value === "string");
    const message = [
      "طلب نقل أثاث جديد — شركة الساوي",
      "",
      `الاسم: ${getValue(data, "name")}`,
      `رقم الهاتف: ${getValue(data, "phone")}`,
      `مكان الرفع: ${getValue(data, "pickupLocation")}`,
      "",
      "عنوان الاستلام",
      `العنوان: ${getValue(data, "pickupAddress")}`,
      `الدور: ${getValue(data, "pickupFloor")}`,
      `مصعد: ${getValue(data, "pickupElevator")}`,
      "",
      "عنوان التوصيل",
      `العنوان: ${getValue(data, "deliveryAddress")}`,
      `الدور: ${getValue(data, "deliveryFloor")}`,
      `مصعد: ${getValue(data, "deliveryElevator")}`,
      "",
      `الأثاث المطلوب نقله: ${getValue(data, "items")}`,
      `الخدمات المطلوبة: ${selectedServices.length ? selectedServices.join("، ") : "لم تحدد"}`,
      `موعد النقل المفضل: ${getValue(data, "movingDate")}`,
      `ملاحظات إضافية: ${getValue(data, "notes")}`,
    ].join("\n");
    const branchPhone = getValue(data, "branch", branches[0].phone);
    const whatsappUrl = `https://wa.me/${branchPhone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span>نموذج طلب النقل</span>
        <p>الحقول المعلّمة بنجمة مطلوبة</p>
      </div>

      <div className="form-grid">
        <label className="form-field">
          <span>الاسم <b aria-hidden="true">*</b></span>
          <input
            autoComplete="name"
            name="name"
            placeholder="الاسم بالكامل"
            required
          />
        </label>
        <label className="form-field">
          <span>رقم الهاتف <b aria-hidden="true">*</b></span>
          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            placeholder="01xxxxxxxxx"
            required
            type="tel"
          />
        </label>
        <label className="form-field form-field-wide">
          <span>مكان الرفع <b aria-hidden="true">*</b></span>
          <select defaultValue="" name="pickupLocation" required>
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
            name="pickupAddress"
            placeholder="المنطقة، الشارع، وأقرب علامة مميزة"
            required
          />
        </label>
        <label className="form-field">
          <span>الدور <b aria-hidden="true">*</b></span>
          <select defaultValue="" name="pickupFloor" required>
            <option disabled value="">
              اختر الدور
            </option>
            {pickupFloors.map((floor) => (
              <option key={floor} value={floor}>
                {floor}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>هل يوجد مصعد؟ <b aria-hidden="true">*</b></span>
          <select defaultValue="" name="pickupElevator" required>
            <option disabled value="">
              اختر الإجابة
            </option>
            <option value="نعم">نعم</option>
            <option value="لا">لا</option>
          </select>
        </label>
        <label className="form-field form-field-wide">
          <span>عنوان التوصيل <b aria-hidden="true">*</b></span>
          <input
            name="deliveryAddress"
            placeholder="المنطقة، الشارع، وأقرب علامة مميزة"
            required
          />
        </label>
        <label className="form-field">
          <span>الدور عند التوصيل <b aria-hidden="true">*</b></span>
          <input
            min="0"
            name="deliveryFloor"
            placeholder="مثال: أرضي أو 3"
            required
          />
        </label>
        <label className="form-field">
          <span>هل يوجد مصعد؟ <b aria-hidden="true">*</b></span>
          <select defaultValue="" name="deliveryElevator" required>
            <option disabled value="">
              اختر الإجابة
            </option>
            <option value="نعم">نعم</option>
            <option value="لا">لا</option>
          </select>
        </label>
        <label className="form-field form-field-wide">
          <span>قطع الأثاث المطلوب نقلها <b aria-hidden="true">*</b></span>
          <textarea
            name="items"
            placeholder="مثال: غرفة نوم، أنتريه، أجهزة..."
            required
            rows={3}
          />
        </label>
      </div>

      <fieldset className="service-fieldset">
        <legend>الخدمات المطلوبة</legend>
        <div className="service-options">
          {serviceOptions.map((option) => (
            <label className="service-option" key={option.value}>
              <input name="services" type="checkbox" value={option.value} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-grid form-grid-bottom">
        <label className="form-field">
          <span>موعد النقل المفضل</span>
          <input name="movingDate" type="date" />
        </label>
        <label className="form-field">
          <span>إرسال الطلب إلى</span>
          <select defaultValue={branches[0].phone} name="branch">
            {branches.map((branch) => (
              <option key={branch.phone} value={branch.phone}>
                {branch.label}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field form-field-wide">
          <span>ملاحظات إضافية</span>
          <textarea
            name="notes"
            placeholder="أي تفاصيل أخرى تساعدنا في تنسيق عملية النقل"
            rows={3}
          />
        </label>
      </div>

      <button className="button button-orange form-submit" type="submit">
        إرسال تفاصيل الطلب عبر واتساب
        <span aria-hidden="true">←</span>
      </button>
      <p className="form-privacy">
        ستُفتح رسالة واتساب جاهزة لمراجعتها وإرسالها بنفسك.
      </p>
    </form>
  );
}
