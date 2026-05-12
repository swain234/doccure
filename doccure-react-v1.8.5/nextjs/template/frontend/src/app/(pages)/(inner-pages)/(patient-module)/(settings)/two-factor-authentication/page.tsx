"use client";


import dynamic from "next/dynamic";

const TwoStepAuthenticationComponent = dynamic(
  () => import("@/pages/patient-module/settings/two-step-authentication/twoStepAuthentication"),
  { 
    ssr: false,
    loading: () => <p>Loading Two-Step Authentication...</p>
  }
);
export default function TwoStepAuthentication(){
    return(
        <><TwoStepAuthenticationComponent/></>
    )
}