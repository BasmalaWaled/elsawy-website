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

export const bookingServiceTypes = [
  { value: "lifting", label: "رفع فقط" },
  { value: "unloading", label: "إنزال فقط" },
  { value: "both", label: "رفع وإنزال" },
] as const;

export type PickupLocation = (typeof pickupLocations)[number];
export type LiftingMethod = (typeof liftingMethods)[number];
export type BookingServiceType = (typeof bookingServiceTypes)[number]["value"];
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
  serviceType: BookingServiceType | "";
  pickupLocation: string;
  pickupAddress: string;
  pickupFloor: string;
  pickupElevator: string;
  deliveryLocation: string;
  deliveryAddress: string;
  deliveryFloor: string;
  deliveryElevator: string;
  items: string;
  services: string[];
  movingDate: string;
  notes: string;
};

type BookingRequestBase = Omit<
  BookingDraft,
  | "serviceType"
  | "pickupLocation"
  | "pickupAddress"
  | "pickupFloor"
  | "pickupElevator"
  | "deliveryLocation"
  | "deliveryAddress"
  | "deliveryFloor"
  | "deliveryElevator"
> & {
  branchId: BookingBranchId;
};

export type BookingRequest =
  | (BookingRequestBase & {
      serviceType: "lifting";
      pickupLocation: PickupLocation;
      pickupAddress: string;
      pickupFloor: BookingFloor;
      pickupElevator: LiftingMethod;
      deliveryLocation?: never;
      deliveryAddress?: never;
      deliveryFloor?: never;
      deliveryElevator?: never;
    })
  | (BookingRequestBase & {
      serviceType: "unloading";
      pickupLocation?: never;
      pickupAddress?: never;
      pickupFloor?: never;
      pickupElevator?: never;
      deliveryLocation: PickupLocation;
      deliveryAddress: string;
      deliveryFloor: BookingFloor;
      deliveryElevator: LiftingMethod;
    })
  | (BookingRequestBase & {
      serviceType: "both";
      pickupLocation: PickupLocation;
      pickupAddress: string;
      pickupFloor: BookingFloor;
      pickupElevator: LiftingMethod;
      deliveryLocation: PickupLocation;
      deliveryAddress: string;
      deliveryFloor: BookingFloor;
      deliveryElevator: LiftingMethod;
    });

export const emptyBookingDraft: BookingDraft = {
  name: "",
  phone: "",
  serviceType: "",
  pickupLocation: "",
  pickupAddress: "",
  pickupFloor: "",
  pickupElevator: "",
  deliveryLocation: "",
  deliveryAddress: "",
  deliveryFloor: "",
  deliveryElevator: "",
  items: "",
  services: [],
  movingDate: "",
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
    serviceType: isBookingServiceType(getText("serviceType"))
      ? getText("serviceType") as BookingServiceType
      : "",
    pickupLocation: getText("pickupLocation"),
    pickupAddress: getText("pickupAddress"),
    pickupFloor: getText("pickupFloor"),
    pickupElevator: getText("pickupElevator"),
    deliveryLocation: getText("deliveryLocation"),
    deliveryAddress: getText("deliveryAddress"),
    deliveryFloor: getText("deliveryFloor"),
    deliveryElevator: getText("deliveryElevator"),
    items: getText("items"),
    services,
    movingDate: getText("movingDate"),
    notes: getText("notes"),
  };
}

export function isBookingServiceType(
  value: string,
): value is BookingServiceType {
  return bookingServiceTypes.some((option) => option.value === value);
}

export function getBookingServiceTypeLabel(
  serviceType: BookingServiceType,
) {
  return (
    bookingServiceTypes.find((option) => option.value === serviceType)?.label ??
    ""
  );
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

type BookingRoutingDetails = {
  serviceType: string;
  pickupLocation?: string;
  deliveryLocation?: string;
};

export function getBookingRoutingLocation(
  details: BookingRoutingDetails,
) {
  return details.serviceType === "unloading"
    ? details.deliveryLocation
    : details.pickupLocation;
}

export function getBookingBranchForDetails(
  details: BookingRoutingDetails,
) {
  return getBookingBranchForPickupLocation(
    getBookingRoutingLocation(details) ?? "",
  );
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
    serviceType: isBookingServiceType(draft.serviceType)
      ? draft.serviceType
      : "",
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
    deliveryLocation: isPickupLocation(draft.deliveryLocation)
      ? draft.deliveryLocation
      : "",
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
    movingDate: draft.movingDate.trim(),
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
  if (!isBookingServiceType(normalizedDraft.serviceType)) {
    return "يرجى اختيار الخدمة المطلوبة.";
  }

  if (
    normalizedDraft.serviceType === "lifting" ||
    normalizedDraft.serviceType === "both"
  ) {
    if (!normalizedDraft.pickupLocation) {
      return "يرجى اختيار مكان الرفع.";
    }
    if (!normalizedDraft.pickupElevator) {
      return "يرجى اختيار طريقة الرفع.";
    }
    if (!normalizedDraft.pickupAddress) {
      return "يرجى إدخال عنوان الرفع.";
    }
    if (!normalizedDraft.pickupFloor) {
      return "يرجى اختيار دور صحيح عند الرفع.";
    }
  }

  if (
    normalizedDraft.serviceType === "unloading" ||
    normalizedDraft.serviceType === "both"
  ) {
    if (!normalizedDraft.deliveryLocation) {
      return "يرجى اختيار مكان الإنزال.";
    }
    if (!normalizedDraft.deliveryElevator) {
      return "يرجى اختيار طريقة الإنزال.";
    }
    if (!normalizedDraft.deliveryAddress) {
      return "يرجى إدخال عنوان الإنزال.";
    }
    if (!normalizedDraft.deliveryFloor) {
      return "يرجى اختيار دور صحيح عند الإنزال.";
    }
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
  const routingLocation = getBookingRoutingLocation(normalizedDraft);
  const branchId = getBookingBranchId(routingLocation ?? "");

  if (getBookingValidationError(normalizedDraft) || !branchId) {
    return null;
  }

  const baseRequest = {
    name: normalizedDraft.name,
    phone: normalizedDraft.phone,
    items: normalizedDraft.items,
    services: normalizedDraft.services,
    movingDate: normalizedDraft.movingDate,
    notes: normalizedDraft.notes,
    branchId,
  };

  if (normalizedDraft.serviceType === "lifting") {
    return {
      ...baseRequest,
      serviceType: "lifting",
      pickupLocation: normalizedDraft.pickupLocation as PickupLocation,
      pickupAddress: normalizedDraft.pickupAddress,
      pickupFloor: normalizedDraft.pickupFloor as BookingFloor,
      pickupElevator: normalizedDraft.pickupElevator as LiftingMethod,
    };
  }

  if (normalizedDraft.serviceType === "unloading") {
    return {
      ...baseRequest,
      serviceType: "unloading",
      deliveryLocation: normalizedDraft.deliveryLocation as PickupLocation,
      deliveryAddress: normalizedDraft.deliveryAddress,
      deliveryFloor: normalizedDraft.deliveryFloor as BookingFloor,
      deliveryElevator: normalizedDraft.deliveryElevator as LiftingMethod,
    };
  }

  return {
    ...baseRequest,
    serviceType: "both",
    pickupLocation: normalizedDraft.pickupLocation as PickupLocation,
    pickupAddress: normalizedDraft.pickupAddress,
    pickupFloor: normalizedDraft.pickupFloor as BookingFloor,
    pickupElevator: normalizedDraft.pickupElevator as LiftingMethod,
    deliveryLocation: normalizedDraft.deliveryLocation as PickupLocation,
    deliveryAddress: normalizedDraft.deliveryAddress,
    deliveryFloor: normalizedDraft.deliveryFloor as BookingFloor,
    deliveryElevator: normalizedDraft.deliveryElevator as LiftingMethod,
  };
}

export function createBookingDraftFromRequest(
  request: BookingRequest,
): BookingDraft {
  return {
    name: request.name,
    phone: request.phone,
    serviceType: request.serviceType,
    pickupLocation: request.pickupLocation ?? "",
    pickupAddress: request.pickupAddress ?? "",
    pickupFloor: request.pickupFloor ?? "",
    pickupElevator: request.pickupElevator ?? "",
    deliveryLocation: request.deliveryLocation ?? "",
    deliveryAddress: request.deliveryAddress ?? "",
    deliveryFloor: request.deliveryFloor ?? "",
    deliveryElevator: request.deliveryElevator ?? "",
    items: request.items,
    services: request.services,
    movingDate: request.movingDate,
    notes: request.notes,
  };
}

export function buildWhatsAppMessage(request: BookingRequest) {
  const branch = getBookingBranchForDetails(request);

  if (!branch) {
    throw new Error("Cannot build a WhatsApp message without a valid pickup location.");
  }

  return [
    "طلب نقل أثاث جديد — شركة الساوي",
    "",
    `الاسم: ${request.name}`,
    `رقم الهاتف: ${request.phone}`,
    `نوع الخدمة: ${getBookingServiceTypeLabel(request.serviceType)}`,
    ...(request.serviceType === "lifting" || request.serviceType === "both"
      ? [
          "",
          "بيانات الرفع",
          `مكان الرفع: ${request.pickupLocation}`,
          `طريقة الرفع: ${request.pickupElevator}`,
          `عنوان الرفع: ${request.pickupAddress}`,
          `الدور عند الرفع: ${request.pickupFloor}`,
        ]
      : []),
    ...(request.serviceType === "unloading" ||
    request.serviceType === "both"
      ? [
          "",
          "بيانات الإنزال",
          `مكان الإنزال: ${request.deliveryLocation}`,
          `طريقة الإنزال: ${request.deliveryElevator}`,
          `عنوان الإنزال: ${request.deliveryAddress}`,
          `الدور عند الإنزال: ${request.deliveryFloor}`,
        ]
      : []),
    "",
    `قطع الأثاث المطلوب نقلها: ${request.items}`,
    `الخدمات الإضافية: ${request.services.length ? request.services.join("، ") : "لا توجد خدمات إضافية مختارة"}`,
    "الخدمات الإضافية اختيارية وقد تكون لها تكلفة منفصلة عن خدمة النقل الأساسية.",
    ...(request.movingDate ? [`موعد النقل المفضل: ${request.movingDate}`] : []),
    `الفرع المسؤول: ${branch.name}`,
    `أرقام الفرع: ${branch.phones.map((phone) => phone.number).join("، ")}`,
    `ملاحظات إضافية: ${request.notes || "لا توجد"}`,
  ].join("\n");
}

export function buildWhatsAppUrl(request: BookingRequest) {
  const branch = getBookingBranchForDetails(request);

  if (!branch) {
    throw new Error("Cannot build a WhatsApp URL without a valid pickup location.");
  }

  const primaryWhatsapp = branch.phones[0].whatsapp;

  return `https://wa.me/${primaryWhatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(request))}`;
}
