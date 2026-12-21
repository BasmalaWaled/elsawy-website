"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Review = {
  name: string;
  quote: string;
  image: string;
  imageAlt: string;
};

const reviews: Review[] = [
  {
    name: "Hamada Gamal",
    quote:
      "جربتهم كذا مره احسن حاجه معاملتهم وصبرهم لحد ما العروسه جابت حاجتها",
    image: "/images/company-image-07.jpg",
    imageAlt: "رأي العميل Hamada Gamal كما ورد في الصورة",
  },
  {
    name: "Ahmed Abdelmksoud",
    quote: "شركه محترمه، تحياتي للساده القائمين عليها",
    image: "/images/company-image-08.jpg",
    imageAlt: "رأي العميل Ahmed Abdelmksoud كما ورد في الصورة",
  },
  {
    name: "هيثم المريوطي",
    quote: "أحسن شركة نقل فى مصر",
    image: "/images/company-image-09.jpg",
    imageAlt: "رأي العميل هيثم المريوطي كما ورد في الصورة",
  },
  {
    name: "Rony Monna",
    quote:
      "بصراحه شركه محترمه وناس محترمه واحسن سعر في السوق والتزام ومعاينه وراحه جدا",
    image: "/images/company-image-10.jpg",
    imageAlt: "رأي العميل Rony Monna كما ورد في الصورة",
  },
  {
    name: "Amr Anwar",
    quote: "هو دا الكلام، اللهم بارك",
    image: "/images/company-image-11.jpg",
    imageAlt: "رأي العميل Amr Anwar كما ورد في الصورة",
  },
  {
    name: "Hamada Gamal",
    quote: "تحيه لعمال الساوى على مجهودهم وطوله بالهم فى نقل العفش",
    image: "/images/company-image-12.jpg",
    imageAlt: "رأي العميل Hamada Gamal كما ورد في الصورة",
  },
];

function Stars() {
  return (
    <span className="review-stars" role="img" aria-label="تقييم خمس نجوم">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} aria-hidden="true" viewBox="0 0 24 24">
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6Z" />
        </svg>
      ))}
    </span>
  );
}

export default function ReviewsGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeReview, setActiveReview] = useState<Review | null>(null);

  const openReview = (review: Review) => {
    setActiveReview(review);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <figure className="review-card" key={`${review.name}-${index}`}>
            <span className="review-quote-mark" aria-hidden="true">
              ”
            </span>
            <Stars />
            <blockquote className="review-quote">{review.quote}</blockquote>
            <figcaption className="review-footer">
              <span className="review-avatar" aria-hidden="true">
                {review.name.trim().charAt(0)}
              </span>
              <span className="review-author">
                <strong>{review.name}</strong>
                <small>عميل الساوي لنقل الأثاث</small>
              </span>
              <button
                className="review-image-button"
                type="button"
                onClick={() => openReview(review)}
                aria-label={`عرض صورة رأي ${review.name} الأصلية`}
              >
                الصورة الأصلية
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        className="review-dialog"
        ref={dialogRef}
        aria-label="صورة رأي العميل الأصلية"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current?.close();
          }
        }}
        onClose={() => setActiveReview(null)}
      >
        {activeReview ? (
          <div className="review-dialog-content">
            <button
              className="review-dialog-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="إغلاق الصورة"
            >
              ×
            </button>
            <Image
              src={activeReview.image}
              alt={activeReview.imageAlt}
              width={1536}
              height={1536}
            />
            <p>
              {activeReview.name}: {activeReview.quote}
            </p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
