"use client";

import dynamic from "next/dynamic";

const PharmacySearchComponents = dynamic(
  () => import("@/pages/pharmacy-module/pharmacy-search/pharmacySearch"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function PharmacySearch() {
  return (
    <>
      <PharmacySearchComponents />
    </>
  );
}
