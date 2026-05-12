"use client";

import dynamic from "next/dynamic";

const DoctorPaymentComponents = dynamic(
  () => import("@/pages/doctor-modules/doctor-payment/doctorPayment"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function DoctorPayment(){
    return(
        <><DoctorPaymentComponents/></>
    )
}