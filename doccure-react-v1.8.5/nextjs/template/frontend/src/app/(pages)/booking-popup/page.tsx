"use client";

import dynamic from "next/dynamic";

const BookingPopupComponent = dynamic(
  () => import("@/pages/patient-module/booking/bookingPopup"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function BookingPopup() {
  return (
    <>
      <BookingPopupComponent />
    </>
  );
}
