"use client";

import dynamic from "next/dynamic";

const DoctorListAvailabilityComponent = dynamic(
  () => import("@/pages/patient-module/doctor-list-availability/doctorListAvailability"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function DoctorListAvailability() {
  return (
    <>
      <DoctorListAvailabilityComponent />
    </>
  );
}
