"use client";
import dynamic from "next/dynamic";

const PatientListComponent = dynamic(
  () => import("@/pages/patient-list/patientList"),
  { 
    ssr: false,
    loading: () => <p>Loading</p>
  }
);
export default function PatientList(){
    return(
        <><PatientListComponent/></>
    )
}