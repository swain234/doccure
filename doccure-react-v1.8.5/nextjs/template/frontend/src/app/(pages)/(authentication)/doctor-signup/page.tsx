"use client";

import dynamic from "next/dynamic";

const DoctorSignupComponents = dynamic(
  () => import("@/pages/authentication/doctor-signup"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Comingsoon() {
  return (
    <>
      <DoctorSignupComponents />
    </>
  );
}
