"use client";

import dynamic from "next/dynamic";

const DoctorClinicsSettingsCompoenents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorClinicsSettings"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorClinicsSettings(){
    return(
        <><DoctorClinicsSettingsCompoenents/></>
    )
}