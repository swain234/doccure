"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeSevenComponent = dynamicImport(
  () => import("@/pages/home-modules/home-seven/homeSeven"),
  { 
    ssr: false,
    loading: () => <p>Loading Home...</p>
  }
);
export default function HomeSeven(){
    return(
        <><HomeSevenComponent/></>
    )
}