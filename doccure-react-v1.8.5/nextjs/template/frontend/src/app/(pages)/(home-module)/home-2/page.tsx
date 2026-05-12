"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeTwoComponent = dynamicImport(
  () => import("@/pages/home-modules/home-two/homeTwo"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function HomeTwo(){
    return(
        <><HomeTwoComponent/></>
    )
}