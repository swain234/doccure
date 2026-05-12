"use client";

import dynamic from "next/dynamic";

const VideoCallComponents = dynamic(
    () => import ("@/pages/other-pages/videocall/index"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    },
)

export default function VideoCall (){

    return(
        <>
            <VideoCallComponents />
        </>
    );
}