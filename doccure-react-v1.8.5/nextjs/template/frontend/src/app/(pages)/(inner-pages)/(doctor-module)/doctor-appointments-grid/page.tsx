"use client";
import dynamic from "next/dynamic";

const DoctorAppointmentsGridComponent = dynamic(
  () => import("@/pages/doctor-modules/appointments/doctorAppointmentsGrid"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorAppointmentsGrid(){
    return(
        <><DoctorAppointmentsGridComponent/></>
    )
}