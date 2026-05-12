"use client";


import dynamic from "next/dynamic";

const PatientAppointmentComponent = dynamic(
  () => import("@/pages/patient-module/patient-appointment/patientAppointment"),
  { 
    ssr: false,
    loading: () => <p>Loading Patient...</p>
  }
);
export default function PatientAppointment(){
    return(
        <><PatientAppointmentComponent/></>
    )
}