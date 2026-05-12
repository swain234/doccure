"use client";

import dynamic from "next/dynamic";

const PrivacyPolicyComponents = dynamic(
    () => import ("@/pages/other-pages/privacy-policy/index"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    },
)

export default function PrivacyPolicy (){

    return(
        <>
            <PrivacyPolicyComponents />
        </>
    );
}