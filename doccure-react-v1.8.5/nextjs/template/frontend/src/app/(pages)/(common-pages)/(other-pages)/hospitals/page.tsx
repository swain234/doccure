"use client";

import dynamic from "next/dynamic";

const HospitalsComponents = dynamic(
    () => import ("@/pages/other-pages/hospitals/hospitals"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    }
)

export default function Hospitals (){
    return(
        <>
            <HospitalsComponents />
        </>
    );
}