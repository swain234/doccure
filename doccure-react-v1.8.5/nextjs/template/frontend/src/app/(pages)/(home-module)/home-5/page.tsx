"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeFiveComponent = dynamicImport(
  () => import("@/pages/home-modules/home-five/homeFive"),
  { 
    ssr: false,
    loading: () => <p>Loading HomePages...</p>
  }
);
export default function HomeFive(){
    return(
        <><HomeFiveComponent/></>
    )
}