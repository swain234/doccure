"use client";


import dynamic from "next/dynamic";

const PatientAppointmentGridComponent = dynamic(
  () => import("@/pages/patient-module/patient-appointment/patientAppointmentGrid"),
  { 
    ssr: false,
    loading: () => <p>Loading Patient...</p>
  }
);
export default function PatientAppointmentGrid(){
    return(
        <><PatientAppointmentGridComponent/></>
    )
}