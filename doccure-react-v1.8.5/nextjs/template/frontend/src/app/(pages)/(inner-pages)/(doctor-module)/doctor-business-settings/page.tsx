"use client";

import dynamic from "next/dynamic";

const DoctorBusinessSettingsComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorBusinessSettings"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorBusinessSettings(){
    return(
        <><DoctorBusinessSettingsComponents/></>
    )
}