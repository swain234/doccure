"use client";

import dynamic from "next/dynamic";

const Booking1Component = dynamic(
  () => import("@/pages/patient-module/booking/booking1"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function Booking1() {
  return (
    <>
      <Booking1Component />
    </>
  );
}
