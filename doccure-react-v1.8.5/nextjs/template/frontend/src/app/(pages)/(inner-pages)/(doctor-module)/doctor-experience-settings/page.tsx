"use client";

import dynamic from "next/dynamic";

const DoctorExperienceSettingsComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorExperienceSettings"),
  {
    ssr: false,
    loading: () => <p>Loading Dashboard...</p>
  }
);
export default function DoctorExperienceSettings(){
  return(
    <><DoctorExperienceSettingsComponents /></>
  )
}