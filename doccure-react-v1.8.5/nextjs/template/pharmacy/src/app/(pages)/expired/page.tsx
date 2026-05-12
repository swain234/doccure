"use client";

import dynamic from "next/dynamic";

const ExpiredComponent = dynamic(
  () => import("@/pages/expired/expired"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Expired(){
    return(
        <><ExpiredComponent/></>
    )
}