"use client";

import dynamic from "next/dynamic";

const PatientAccountsComponent = dynamic(
  () => import("@/pages/patient-module/accounts/index"),
  {
    ssr: false,
    loading: () => <p>Loading Patients...</p>,
  }
);
export default function PatientAccounts() {
  return (
    <>
      <PatientAccountsComponent />
    </>
  );
}
