"use client";

import dynamic from "next/dynamic";

const EditSupplierComponent = dynamic(
  () => import("@/pages/supplier/editSupplier"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function EditSupplier(){
    return(
        <><EditSupplierComponent/></>
    )
}