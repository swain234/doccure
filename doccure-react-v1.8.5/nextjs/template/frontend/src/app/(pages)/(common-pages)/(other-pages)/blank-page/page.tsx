"use client";

import dynamic from "next/dynamic";

const BlankPageComponents = dynamic(
    () => import("@/pages/other-pages/blank-page/blankPage"),
    {
        ssr: false,
        loading: () => <p>Loading Pages...</p>,
    }
)

export default function BlankPage(){
    return(
        <>
            <BlankPageComponents />
        </>
    )
}