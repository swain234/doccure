"use client";

import dynamic from "next/dynamic";

const AccountsComponents = dynamic(
  () => import("@/pages/doctor-modules/accounts/accounts"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function Accounts(){
    return(
        <><AccountsComponents/></>
    )
}