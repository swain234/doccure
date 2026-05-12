"use client";

import dynamic from "next/dynamic";

const InvoicesComponents = dynamic(
  () => import("@/pages/doctor-modules/invoices/invoices"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function Invoices(){
    return(
        <><InvoicesComponents/></>
    )
}