"use client";

import dynamic from "next/dynamic";

const PatientChatComponent = dynamic(
  () => import("@/pages/patient-module/chat/patientChat"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function PatientChat() {
  return (
    <>
      <PatientChatComponent />
    </>
  );
}
