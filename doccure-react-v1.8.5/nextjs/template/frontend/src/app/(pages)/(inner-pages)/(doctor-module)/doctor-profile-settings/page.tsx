"use client";

import dynamic from "next/dynamic";

const DoctorProfileSettingsComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorProfileSettings"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorProfileSettings(){
    return(
        <><DoctorProfileSettingsComponents/></>
    )
}   