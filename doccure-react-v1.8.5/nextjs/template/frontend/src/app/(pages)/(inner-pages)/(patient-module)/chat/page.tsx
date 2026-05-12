
"use client";

import dynamic from "next/dynamic";

const ChatComponents = dynamic(
    () => import("@/pages/other-pages/chat/chat"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    }
)

export default function Chat (){
    return(
        <>
            <ChatComponents />
        </>
    );
}