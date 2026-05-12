"use client";

import dynamic from "next/dynamic";

const DoctorListComponent = dynamic(
  () => import("@/pages/patient-module/doctorlist/doctorList"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function DoctorList() {
  return (
    <>
      <DoctorListComponent />
    </>
  );
}
