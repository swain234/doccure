
"use client";

import dynamic from "next/dynamic";

const ClinicComponents = dynamic(
    () => import("@/pages/other-pages/clinic/clinic"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    }
)

export default function Clinic (){
    return(
        <>
            <ClinicComponents />
        </>
    );
}