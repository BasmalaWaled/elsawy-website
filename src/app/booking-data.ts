export const bookingServiceOptions = [
  { value: "تغليف كامل", label: "تغليف كامل" },
  { value: "فك وتركيب", label: "فك وتركيب" },
  { value: "ونش هيدروليكي", label: "ونش هيدروليكي" },
  { value: "سيارات نقل", label: "سيارات نقل" },
] as const;

export const floorOptions = [
  "أرضي",
  "الدور الأول",
  "الدور الثاني",
  "الدور الثالث",
  "الدور الرابع",
  "الدور الخامس",
  "الدور السادس",
  "الدور السابع",
  "الدور الثامن",
  "الدور التاسع",
  "الدور العاشر",
  "الدور الحادي عشر",
  "الدور الثاني عشر",
] as const;

export const pickupLocations = ["مغاغة", "سمالوط", "بني مزار", "القاهرة", "الجيزة"] as const;

export type BookingBranchId = "beni-mazar" | "maghagha";

export type CompanyBranch = {
  id: BookingBranchId;
  name: string;
  address: string;
  phones: { number: string; whatsapp: string }[];
};

export const branchesById: Record<BookingBranchId, CompanyBranch> = {
  "beni-mazar": {
    id: "beni-mazar",
    name: "فرع بني مزار",
    address: "طريق الساحة، خلف بنك تمويلي",
    phones: [
      { number: "01007150071", whatsapp: "201007150071" },
      { number: "01113055577", whatsapp: "201113055577" },
    ],
  },
  maghagha: {
    id: "maghagha",
    name: "فرع مغاغة",
    address: "شارع الثورة العبور، أمام أسواق سيف",
    phones: [{ number: "01040533366", whatsapp: "201040533366" }],
  },
};

export const branches = [
  branchesById["beni-mazar"],
  branchesById.maghagha,
];

export type BookingDraft = {
  name: string;
  phone: string;
  pickupLocation: string;
  pickupAddress: string;
  pickupFloor: string;
  pickupElevator: string;
  deliveryAddress: string;
  deliveryFloor: string;
  deliveryElevator: string;
  items: string;
  services: string[];
  movingDate: string;
  branchId: string;
  notes: string;
};

export type BookingRequest = Omit<BookingDraft, "branchId"> & {
  branchId: BookingBranchId;
};

export const emptyBookingDraft: BookingDraft = {
  name: "",
  phone: "",
  pickupLocation: "",
  pickupAddress: "",
  pickupFloor: "",
  pickupElevator: "",
  deliveryAddress: "",
  deliveryFloor: "",
  deliveryElevator: "",
  items: "",
  services: [],
  movingDate: "",
  branchId: "",
  notes: "",
};

export function readBookingDraft(formData: FormData): BookingDraft {
  const getText = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const services = formData
    .getAll("services")
    .filter(
      (value): value is string =>
        typeof value === "string" &&
        bookingServiceOptions.some((option) => option.value === value),
    );

  return {
    name: getText("name"),
    phone: getText("phone"),
    pickupLocation: getText("pickupLocation"),
    pickupAddress: getText("pickupAddress"),
    pickupFloor: getText("pickupFloor"),
    pickupElevator: getText("pickupElevator"),
    deliveryAddress: getText("deliveryAddress"),
    deliveryFloor: getText("deliveryFloor"),
    deliveryElevator: getText("deliveryElevator"),
    items: getText("items"),
    services,
    movingDate: getText("movingDate"),
    branchId: getText("branch"),
    notes: getText("notes"),
  };
}

export function isBookingBranchId(value: string): value is BookingBranchId {
  return value === "beni-mazar" || value === "maghagha";
}

export function getBookingBranch(value: string) {
  return isBookingBranchId(value) ? branchesById[value] : undefined;
}

export function createBookingRequest(
  draft: BookingDraft,
): BookingRequest | null {
  if (!isBookingBranchId(draft.branchId)) {
    return null;
  }

  return { ...draft, branchId: draft.branchId };
}

export function buildWhatsAppMessage(request: BookingRequest) {
  const branch = branchesById[request.branchId];

  return [
    "طلب نقل أثاث جديد — شركة الساوي",
    "",
    `الاسم: ${request.name}`,
    `رقم الهاتف: ${request.phone}`,
    `مكان الرفع: ${request.pickupLocation}`,
    "",
    "عنوان الاستلام",
    `العنوان: ${request.pickupAddress}`,
    `الدور: ${request.pickupFloor}`,
    `مصعد: ${request.pickupElevator}`,
    "",
    "عنوان التوصيل",
    `العنوان: ${request.deliveryAddress}`,
    `الدور: ${request.deliveryFloor}`,
    `مصعد: ${request.deliveryElevator}`,
    "",
    `قطع الأثاث المطلوب نقلها: ${request.items}`,
    `الخدمات الإضافية: ${request.services.length ? request.services.join("، ") : "لا توجد خدمات إضافية مختارة"}`,
    "الخدمات الإضافية اختيارية وقد تكون لها تكلفة منفصلة عن خدمة النقل الأساسية.",
    `موعد النقل المفضل: ${request.movingDate || "لم يحدد بعد"}`,
    `الفرع المسؤول: ${branch.name}`,
    `أرقام الفرع: ${branch.phones.map((phone) => phone.number).join("، ")}`,
    `ملاحظات إضافية: ${request.notes || "لا توجد"}`,
  ].join("\n");
}

export function buildWhatsAppUrl(request: BookingRequest) {
  const branch = branchesById[request.branchId];
  const primaryWhatsapp = branch.phones[0].whatsapp;

  return `https://wa.me/${primaryWhatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(request))}`;
}
