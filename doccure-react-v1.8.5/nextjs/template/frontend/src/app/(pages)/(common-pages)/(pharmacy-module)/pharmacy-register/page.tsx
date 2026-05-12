"use client";

import dynamic from "next/dynamic";

const PharmacyRegisterComponents = dynamic(
  () => import("@/pages/pharmacy-module/pharmacy-register/pharmacyRegister"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function PharmacyRegister() {
  return (
    <>
      <PharmacyRegisterComponents />
    </>
  );
}
