"use client";

import dynamic from "next/dynamic";

const DoctorEducationSettingsComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorEducationSettings"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorEducationSettings(){
    return(
        <><DoctorEducationSettingsComponents/></>
    )
}