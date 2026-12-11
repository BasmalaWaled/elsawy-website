export type WorkCategory = "تغليف" | "فك وتركيب" | "ونش" | "نقل";

export type WorkPhoto = {
  src: string;
  alt: string;
  title: string;
  categories: WorkCategory[];
  kind: "image";
  layout: "featured" | "portrait" | "standard";
};

export const workPhotos: readonly WorkPhoto[] = [
  {
    src: "/images/company-image-03.jpg",
    alt: "تغليف المقتنيات والأثاث",
    title: "تغليف المقتنيات",
    categories: ["تغليف"],
    kind: "image",
    layout: "featured",
  },
  {
    src: "/images/company-image-04.jpg",
    alt: "تغليف وحماية الأثاث",
    title: "تغليف الأثاث",
    categories: ["تغليف"],
    kind: "image",
    layout: "featured",
  },
  {
    src: "/images/company-image-05.jpg",
    alt: "فك وتركيب الأثاث",
    title: "فك وتركيب الأثاث",
    categories: ["فك وتركيب"],
    kind: "image",
    layout: "portrait",
  },
  {
    src: "/images/company-image-14.jpg",
    alt: "فك وتركيب التكييف",
    title: "فك وتركيب التكييف",
    categories: ["فك وتركيب"],
    kind: "image",
    layout: "portrait",
  },
  {
    src: "/images/company-image-02.jpg",
    alt: "الونش الهيدروليكي وسيارة نقل الأثاث",
    title: "الونش وسيارات النقل",
    categories: ["ونش", "نقل"],
    kind: "image",
    layout: "standard",
  },
];

export const workProcessVideo = {
  src: "/videos/moving-process.mp4",
  poster: "/images/company-image-02.jpg",
  alt: "فيديو مراحل نقل الأثاث مع الساوي",
  title: "شاهد عملية نقل متكاملة مع الساوي",
  categories: ["تغليف", "فك وتركيب", "ونش", "نقل"] as WorkCategory[],
  kind: "video" as const,
  layout: "standard" as const,
};
