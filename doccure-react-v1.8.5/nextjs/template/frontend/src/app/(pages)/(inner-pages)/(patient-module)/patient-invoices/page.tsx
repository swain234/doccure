"use client";


import dynamic from "next/dynamic";

const PatientInvoiceComponent = dynamic(
  () => import("@/pages/patient-module/patient-invoice/index"),
  { 
    ssr: false,
    loading: () => <p>Loading Patient Invoice...</p>
  }
);
export default function PatientInvoice(){
    return(
        <><PatientInvoiceComponent/></>
    )
}