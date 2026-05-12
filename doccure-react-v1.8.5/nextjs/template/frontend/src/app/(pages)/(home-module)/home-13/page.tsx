"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeThirteenComponent = dynamicImport(
  () => import("@/pages/home-modules/home-thirteen/homeThirteen"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function HomeThirteen(){
    return(
        <><HomeThirteenComponent /></>
    )
}