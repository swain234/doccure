"use client";

import dynamic from "next/dynamic";

const DoctorRequestComponent = dynamic(
  () => import("@/pages/doctor-modules/doctor-request/doctorRequest"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorRequest(){
    return(
        <><DoctorRequestComponent/></>
    )
}