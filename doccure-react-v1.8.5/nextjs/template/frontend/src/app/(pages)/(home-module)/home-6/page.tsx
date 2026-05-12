"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeSixComponent = dynamicImport(
  () => import("@/pages/home-modules/home-six/homeSix"),
  { 
    ssr: false,
    loading: () => <p>Loading HomePages...</p>
  }
);
export default function HomeSix(){
    return(
        <><HomeSixComponent/></>
    )
}