"use client";

import dynamic from "next/dynamic";

const DoctorListComponent = dynamic(
  () => import("@/pages/doctor-list/doctorList"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function DoctorList() {
  return (
    <>
      <DoctorListComponent />
    </>
  );
}
