"use client";

import dynamic from "next/dynamic";

const TermsConditionComponents = dynamic(
    () => import ("@/pages/other-pages/terms-condition/termsCondition"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    },
)

export default function TermsCondition (){

    return(
        <>
            <TermsConditionComponents />
        </>
    );
}