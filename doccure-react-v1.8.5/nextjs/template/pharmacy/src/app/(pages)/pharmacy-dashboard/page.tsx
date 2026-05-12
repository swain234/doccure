"use client";

import dynamic from "next/dynamic";

const PharmacyDashboardComponent = dynamic(
  () => import("@/pages/pharmacy-dashboard/pharmacyDashboard"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function PharmacyDashboard() {
  return (
    <>
      <PharmacyDashboardComponent />
    </>
  );
}
