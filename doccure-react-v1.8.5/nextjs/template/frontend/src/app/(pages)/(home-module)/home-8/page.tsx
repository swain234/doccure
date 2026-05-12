"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeEightComponent = dynamicImport(
  () => import("@/pages/home-modules/home-eight/homeEight"),
  { 
    ssr: false,
    loading: () => <p>Loading Home...</p>
  }
);
export default function HomeEight(){
    return(
        <><HomeEightComponent/></>
    )
}