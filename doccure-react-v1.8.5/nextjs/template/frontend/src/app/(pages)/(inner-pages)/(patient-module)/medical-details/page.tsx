"use client";

import dynamic from "next/dynamic";

const MedicalDetailsComponent = dynamic(
  () => import("@/pages/patient-module/medicaldetails/index"),
  {
    ssr: false,
    loading: () => <p>Loading Patients...</p>,
  }
);
export default function MedicalDetails() {
  return (
    <>
      <MedicalDetailsComponent />
    </>
  );
}
