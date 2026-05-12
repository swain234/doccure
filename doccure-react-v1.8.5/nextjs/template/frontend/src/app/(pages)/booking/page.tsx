"use client";

import dynamic from "next/dynamic";

const BookingComponent = dynamic(
  () => import("@/pages/patient-module/booking/booking"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function Booking() {
  return (
    <>
      <BookingComponent />
    </>
  );
}
