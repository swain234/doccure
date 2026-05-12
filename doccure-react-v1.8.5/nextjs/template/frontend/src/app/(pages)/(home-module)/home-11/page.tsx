"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeElevenComponent = dynamicImport(
  () => import("@/pages/home-modules/home-eleven/homeEleven"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function HomeEleven(){
    return(
        <><HomeElevenComponent /></>
    )
}