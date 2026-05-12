"use client";

import dynamic from "next/dynamic";

const DoctorDashboardComponent = dynamic(
  () => import("@/pages/doctor-modules/doctor-dashboard/doctorDashboard"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorDashboard(){
    return(
        <><DoctorDashboardComponent/></>
    )
}