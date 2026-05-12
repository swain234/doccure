"use client";

import dynamic from "next/dynamic";

const SupplierComponent = dynamic(
  () => import("@/pages/supplier/supplier"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Supplier(){
    return(
        <><SupplierComponent/></>
    )
}