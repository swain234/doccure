"use client";

import dynamic from "next/dynamic";

const DoctorProfileComponent = dynamic(
  () => import("@/pages/patient-module/doctorprofile/index"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function DoctorProfile() {
  return (
    <>
      <DoctorProfileComponent />
    </>
  );
}
