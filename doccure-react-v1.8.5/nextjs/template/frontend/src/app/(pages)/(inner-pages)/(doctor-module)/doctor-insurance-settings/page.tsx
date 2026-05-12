"use client";

import dynamic from "next/dynamic";

const DoctorInsuranceSettingsComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-settings/doctorInsuranceSettings"),
  {
    ssr: false,
    loading: () => <p>Loading Dashboard...</p>
  }
);
export default function DoctorInsuranceSettings(){
  return(
    <><DoctorInsuranceSettingsComponents /></>
  )
}