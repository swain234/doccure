"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeThreeComponent = dynamicImport(
  () => import("@/pages/home-modules/home-three/homeThree"),
  { 
    ssr: false,
    loading: () => <p>Loading Home...</p>
  }
);
export default function HomeThree(){
    return(
        <><HomeThreeComponent/></>
    )
}