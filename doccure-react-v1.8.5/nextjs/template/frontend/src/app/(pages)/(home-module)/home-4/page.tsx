"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeFourComponent = dynamicImport(
  () => import("@/pages/home-modules/home-four/homeFour"),
  { 
    ssr: false,
    loading: () => <p>Loading HomePages...</p>
  }
);
export default function HomeFour(){
    return(
        <><HomeFourComponent/></>
    )
}