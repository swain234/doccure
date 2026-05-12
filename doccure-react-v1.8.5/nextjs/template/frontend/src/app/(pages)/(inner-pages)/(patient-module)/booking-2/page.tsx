"use client";

import dynamic from "next/dynamic";

const Booking2Component = dynamic(
  () => import("@/pages/patient-module/booking/booking1"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function Booking2() {
  return (
    <>
      <Booking2Component />
    </>
  );
}
