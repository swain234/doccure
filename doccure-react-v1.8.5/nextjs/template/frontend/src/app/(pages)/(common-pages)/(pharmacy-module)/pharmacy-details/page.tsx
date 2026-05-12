"use client";

import dynamic from "next/dynamic";

const PharmacyDetailsComponent = dynamic(
  () => import("@/pages/pharmacy-module/pharmacy-details/pharmacyDetails"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function PharmacyDetails() {
  return (
    <>
      <PharmacyDetailsComponent />
    </>
  );
}
