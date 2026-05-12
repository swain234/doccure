"use client";


import dynamic from "next/dynamic";

const DeleteAccountComponent = dynamic(
  () => import("@/pages/patient-module/settings/delete-account/deleteAccount"),
  { 
    ssr: false,
    loading: () => <p>Loading Accounts...</p>
  }
);
export default function DeleteAccount(){
    return(
        <><DeleteAccountComponent/></>
    )
}