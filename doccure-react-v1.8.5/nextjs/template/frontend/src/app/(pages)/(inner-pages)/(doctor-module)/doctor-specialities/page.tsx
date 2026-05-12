"use client";

import dynamic from "next/dynamic";

const DoctorSpecialitiesComponent = dynamic(
  () => import("@/pages/doctor-modules/doctor-specialities/doctorSpecialities"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function  DoctorSpecialities(){
    return(
        <><DoctorSpecialitiesComponent/></>
    )
}