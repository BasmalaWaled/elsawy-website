import type { Metadata } from "next";
import BookingExperience from "./booking-experience";
import SiteHeader from "../site-header";

const bookingTitle = "اطلب نقل أثاث بالمنيا";
const bookingDescription =
  "جهز طلب نقل أثاثك واختر خدماتك والفرع المناسب في بني مزار أو مغاغة، ثم أرسل التفاصيل للفرع عبر واتساب.";

export const metadata: Metadata = {
  title: bookingTitle,
  description: bookingDescription,
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: bookingTitle,
    description: bookingDescription,
    type: "website",
    locale: "ar_EG",
  },
};

export default function BookingPage() {
  return (
    <>
      <SiteHeader currentPage="booking" />
      <BookingExperience />
    </>
  );
}
