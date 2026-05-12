"use client";


import dynamic from "next/dynamic";

const PasswordComponent = dynamic(
  () => import("@/pages/patient-module/settings/password/index"),
  { 
    ssr: false,
    loading: () => <p>Loading Profile...</p>
  }
);
export default function Password(){
    return(
        <><PasswordComponent/></>
    )
}