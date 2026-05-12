"use client";

import dynamic from "next/dynamic";

const SpecialityComponents = dynamic(
    () => import ("@/pages/other-pages/speciality/speciality"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    },
)

export default function Speciality (){

    return(
        <>
            <SpecialityComponents />
        </>
    );
}