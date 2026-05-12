"use client";
import dynamic from "next/dynamic";
const AppointmentsComponent = dynamic(
  () => import("@/pages/doctor-modules/appointments/appointments"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function Appointments(){
    return(
        <><AppointmentsComponent/></>
    )
}