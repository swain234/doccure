"use client";

import dynamic from "next/dynamic";

const PatientSignupComponents = dynamic(
  () => import("@/pages/authentication/patient-signup"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function PatientSignup() {
  return (
    <>
      <PatientSignupComponents />
    </>
  );
}
