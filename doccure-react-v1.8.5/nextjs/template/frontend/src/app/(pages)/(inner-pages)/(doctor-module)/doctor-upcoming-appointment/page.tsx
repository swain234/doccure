"use client";

import dynamic from "next/dynamic";

const DoctorUpcomingAppointmentComponent = dynamic(
  () => import("@/pages/doctor-modules/appointments/doctorUpcomingAppointment"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorUpcomingAppointment(){
    return(
        <><DoctorUpcomingAppointmentComponent/></>
    )
}