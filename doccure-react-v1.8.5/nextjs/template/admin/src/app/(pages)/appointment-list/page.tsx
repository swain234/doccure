"use client";
import dynamic from "next/dynamic";

const AppointmentListComponent = dynamic(
  () => import("@/pages/appointment-list/appointmentList"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function AppointmentList() {
  return (
    <>
      <AppointmentListComponent />
    </>
  );
}
