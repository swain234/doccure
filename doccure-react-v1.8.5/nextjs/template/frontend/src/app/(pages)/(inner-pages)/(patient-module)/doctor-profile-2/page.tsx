"use client";

import dynamic from "next/dynamic";

const DoctorProfileTwoComponent = dynamic(
  () => import("@/pages/patient-module/doctorprofile2/index"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function DoctorProfileTwo() {
  return (
    <>
      <DoctorProfileTwoComponent />
    </>
  );
}
