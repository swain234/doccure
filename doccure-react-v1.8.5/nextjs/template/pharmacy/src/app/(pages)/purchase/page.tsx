"use client";

import dynamic from "next/dynamic";

const PurchaseComponent = dynamic(
  () => import("@/pages/purchase/purchase"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function purchase(){
    return(
        <><PurchaseComponent/></>
    )
}