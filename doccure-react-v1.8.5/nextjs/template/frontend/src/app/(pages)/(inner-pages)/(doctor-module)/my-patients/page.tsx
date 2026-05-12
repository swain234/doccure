"use client";

import dynamic from "next/dynamic";

const MyPatientsComponent = dynamic(
  () => import("@/pages/doctor-modules/my-patients/myPatients"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function Mypatients(){
    return(
        <><MyPatientsComponent/></>
    )
}