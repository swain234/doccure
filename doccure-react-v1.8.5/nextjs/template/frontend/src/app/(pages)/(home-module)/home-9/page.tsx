"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeNineComponent = dynamicImport(
  () => import("@/pages/home-modules/home-nine/homeNine"),
  { 
    ssr: false,
    loading: () => <p>Loading Home...</p>
  }
);
export default function HomeNine(){
    return(
        <><HomeNineComponent/></>
    )
}