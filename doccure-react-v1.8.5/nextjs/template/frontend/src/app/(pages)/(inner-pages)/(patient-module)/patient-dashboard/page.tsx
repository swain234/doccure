"use client";


import dynamic from "next/dynamic";

const PatientDashboardComponent = dynamic(
  () => import("@/pages/patient-module/patient-dashboard/patientDashboard"),
  { 
    ssr: false,
    loading: () => <p>Loading Patient Dashboard...</p>
  }
);
export default function PatientDashboard(){
    return(
        <><PatientDashboardComponent/></>
    )
}