"use client";

import dynamic from "next/dynamic";

const PricingComponents = dynamic(
    () => import ("@/pages/other-pages/pricing/pricing"),
    {
        ssr : false,
        loading:() => <p>Loading Page...</p>
    }
)

export default function Pricing (){
    return(
        <>
            <PricingComponents />
        </>
    )
}