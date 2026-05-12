"use client";

import dynamic from "next/dynamic";

const MedicalRecordsComponets = dynamic(
  () => import("@/pages/patient-module/medicalrecords/index"),
  {
    ssr: false,
    loading: () => <p>Loading Patients...</p>,
  }
);
export default function MedicalRecords() {
  return (
    <>
      <MedicalRecordsComponets />
    </>
  );
}
