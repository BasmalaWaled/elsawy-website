export const bookingServiceOptions = [
  { value: "تغليف ", label: "تغليف" },
  { value: "فك وتركيب", label: "فك وتركيب" },
  { value: "فك فقط", label: "فك فقط" },
  { value: "فك وتركيب تكيف", label: "فك وتركيب تكيف" },
] as const;

export const manualFloorOptions = [
  "أرضي",
  "الأول علوي",
  "الثاني علوي",
  "الثالث علوي",
  "الرابع علوي",
] as const;

export const hydraulicLiftFloorOptions = [
  "البلكونة الثانية",
  "البلكونة الثالثة",
  "البلكونة الرابعة",
  "البلكونة الخامسة",
  "البلكونة السادسة",
  "البلكونة السابعة",
  "البلكونة الثامنة",
  "البلكونة التاسعة",
  "البلكونة العاشرة",
  "البلكونة الحادية عشرة",
  "البلكونة الثانية عشرة",
] as const;

export const pickupLocations = ["مغاغة", "سمالوط", "بني مزار", "مطاي", "العدوة"] as const;

export const liftingMethods = ["يدوي", "ونش"] as const;

export type PickupLocation = (typeof pickupLocations)[number];
export type LiftingMethod = (typeof liftingMethods)[number];
export type BookingFloor =
  | (typeof manualFloorOptions)[number]
  | (typeof hydraulicLiftFloorOptions)[number];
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

export const branchIdByPickupLocation: Record<
  PickupLocation,
  BookingBranchId
> = {
  "بني مزار": "beni-mazar",
  مطاي: "beni-mazar",
  سمالوط: "beni-mazar",
  مغاغة: "maghagha",
  العدوة: "maghagha",
};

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
  notes: string;
};

export type BookingRequest = BookingDraft & {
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
    notes: getText("notes"),
  };
}

export function isPickupLocation(value: string): value is PickupLocation {
  return pickupLocations.some((location) => location === value);
}

export function isLiftingMethod(value: string): value is LiftingMethod {
  return liftingMethods.some((method) => method === value);
}

export function getValidFloors(
  liftingMethod: string,
): readonly BookingFloor[] {
  if (liftingMethod === "يدوي") {
    return manualFloorOptions;
  }

  if (liftingMethod === "ونش") {
    return hydraulicLiftFloorOptions;
  }

  return [];
}

export function isFloorValidForLiftingMethod(
  floor: string,
  liftingMethod: string,
): floor is BookingFloor {
  return getValidFloors(liftingMethod).some(
    (validFloor) => validFloor === floor,
  );
}

export function getBookingBranchId(
  pickupLocation: string,
): BookingBranchId | undefined {
  return isPickupLocation(pickupLocation)
    ? branchIdByPickupLocation[pickupLocation]
    : undefined;
}

export function getBookingBranchForPickupLocation(
  pickupLocation: string,
) {
  const branchId = getBookingBranchId(pickupLocation);
  return branchId ? branchesById[branchId] : undefined;
}

export function normalizeBookingDraft(draft: BookingDraft): BookingDraft {
  const pickupElevator = isLiftingMethod(draft.pickupElevator)
    ? draft.pickupElevator
    : "";
  const deliveryElevator = isLiftingMethod(draft.deliveryElevator)
    ? draft.deliveryElevator
    : "";

  return {
    name: draft.name.trim(),
    phone: draft.phone.trim(),
    pickupLocation: isPickupLocation(draft.pickupLocation)
      ? draft.pickupLocation
      : "",
    pickupAddress: draft.pickupAddress.trim(),
    pickupFloor: isFloorValidForLiftingMethod(
      draft.pickupFloor,
      pickupElevator,
    )
      ? draft.pickupFloor
      : "",
    pickupElevator,
    deliveryAddress: draft.deliveryAddress.trim(),
    deliveryFloor: isFloorValidForLiftingMethod(
      draft.deliveryFloor,
      deliveryElevator,
    )
      ? draft.deliveryFloor
      : "",
    deliveryElevator,
    items: draft.items.trim(),
    services: draft.services.filter((service) =>
      bookingServiceOptions.some((option) => option.value === service),
    ),
    notes: draft.notes.trim(),
  };
}

export function getBookingValidationError(draft: BookingDraft): string | null {
  const normalizedDraft = normalizeBookingDraft(draft);

  if (!normalizedDraft.name) {
    return "يرجى إدخال اسم العميل.";
  }
  if (!normalizedDraft.phone) {
    return "يرجى إدخال رقم هاتف العميل.";
  }
  if (!normalizedDraft.pickupLocation) {
    return "يرجى اختيار مكان الرفع.";
  }
  if (!normalizedDraft.pickupElevator) {
    return "يرجى اختيار طريقة الرفع عند الرفع.";
  }
  if (!normalizedDraft.pickupFloor) {
    return "يرجى اختيار دور صحيح عند الرفع.";
  }
  if (!normalizedDraft.pickupAddress) {
    return "يرجى إدخال عنوان الرفع.";
  }
  if (!normalizedDraft.deliveryElevator) {
    return "يرجى اختيار طريقة الرفع عند الإنزال.";
  }
  if (!normalizedDraft.deliveryFloor) {
    return "يرجى اختيار دور صحيح عند الإنزال.";
  }
  if (!normalizedDraft.deliveryAddress) {
    return "يرجى إدخال عنوان الإنزال.";
  }
  if (!normalizedDraft.items) {
    return "يرجى إدخال قطع الأثاث المطلوب نقلها.";
  }

  return null;
}

export function createBookingRequest(
  draft: BookingDraft,
): BookingRequest | null {
  const normalizedDraft = normalizeBookingDraft(draft);
  const branchId = getBookingBranchId(normalizedDraft.pickupLocation);

  if (getBookingValidationError(normalizedDraft) || !branchId) {
    return null;
  }

  return { ...normalizedDraft, branchId };
}

export function buildWhatsAppMessage(request: BookingRequest) {
  const branch = getBookingBranchForPickupLocation(request.pickupLocation);

  if (!branch) {
    throw new Error("Cannot build a WhatsApp message without a valid pickup location.");
  }

  return [
    "طلب نقل أثاث جديد — شركة الساوي",
    "",
    `الاسم: ${request.name}`,
    `رقم الهاتف: ${request.phone}`,
    `مكان الرفع: ${request.pickupLocation}`,
    "",
    "رفع الأثاث",
    `عنوان الرفع: ${request.pickupAddress}`,
    `طريقة الرفع عند الرفع: ${request.pickupElevator}`,
    `الدور عند الرفع: ${request.pickupFloor}`,
    "",
    "إنزال الأثاث",
    `عنوان الإنزال: ${request.deliveryAddress}`,
    `طريقة الرفع عند الإنزال: ${request.deliveryElevator}`,
    `الدور عند الإنزال: ${request.deliveryFloor}`,
    "",
    `قطع الأثاث المطلوب نقلها: ${request.items}`,
    `الخدمات الإضافية: ${request.services.length ? request.services.join("، ") : "لا توجد خدمات إضافية مختارة"}`,
    "الخدمات الإضافية اختيارية وقد تكون لها تكلفة منفصلة عن خدمة النقل الأساسية.",
    `الفرع المسؤول: ${branch.name}`,
    `أرقام الفرع: ${branch.phones.map((phone) => phone.number).join("، ")}`,
    `ملاحظات إضافية: ${request.notes || "لا توجد"}`,
  ].join("\n");
}

export function buildWhatsAppUrl(request: BookingRequest) {
  const branch = getBookingBranchForPickupLocation(request.pickupLocation);

  if (!branch) {
    throw new Error("Cannot build a WhatsApp URL without a valid pickup location.");
  }

  const primaryWhatsapp = branch.phones[0].whatsapp;

  return `https://wa.me/${primaryWhatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(request))}`;
}
