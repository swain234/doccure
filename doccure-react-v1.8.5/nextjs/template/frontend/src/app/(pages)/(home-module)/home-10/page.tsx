"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeTenComponent = dynamicImport(
  () => import("@/pages/home-modules/home-ten/homeTen"),
  { 
    ssr: false,
    loading: () => <p>Loading Home...</p>
  }
);
export default function HomeTen(){
    return(
        <><HomeTenComponent/></>
    )
}