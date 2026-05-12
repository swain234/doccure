"use client";

import dynamic from "next/dynamic";

const DoctorGridComponent = dynamic(
  () => import("@/pages/patient-module/doctorgrid/doctorGrid"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function DoctorGrid() {
  return (
    <>
      <DoctorGridComponent />
    </>
  );
}
