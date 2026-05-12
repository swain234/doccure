"use client";


import dynamic from "next/dynamic";

const DependentComponent = dynamic(
  () => import("@/pages/patient-module/dependent/index"),
  { 
    ssr: false,
    loading: () => <p>Loading Patient...</p>
  }
);
export default function Dependent(){
    return(
        <><DependentComponent/></>
    )
}