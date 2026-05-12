"use client";
import dynamic from "next/dynamic";

const AddSupplierComponent = dynamic(
  () => import("@/pages/supplier/addSupplier"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function AddSupplier(){
    return(
        <><AddSupplierComponent/></>
    )
}