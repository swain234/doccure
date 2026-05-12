"use client";

import dynamic from "next/dynamic";

const DoctorAwardsSettingsComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorAwardsSettings"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorAwardsSettings(){
    return(
        <><DoctorAwardsSettingsComponents/></>
    )
}