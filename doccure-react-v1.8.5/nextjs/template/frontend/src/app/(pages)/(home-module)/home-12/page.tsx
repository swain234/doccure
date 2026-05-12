"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeTwelveComponent = dynamicImport(
  () => import("@/pages/home-modules/home-twelve/homeTwelve"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function HomeTwelve(){
    return(
        <><HomeTwelveComponent /></>
    )
}