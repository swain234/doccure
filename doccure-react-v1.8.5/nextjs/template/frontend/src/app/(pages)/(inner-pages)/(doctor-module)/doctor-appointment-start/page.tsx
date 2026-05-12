"use client";
import dynamic from "next/dynamic";
const DoctorAppointmentStartComponent = dynamic(
  () => import("@/pages/doctor-modules/appointments/doctorAppointmentStart"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorAppointmentStart(){
    return(
        <><DoctorAppointmentStartComponent/></>
    )
}