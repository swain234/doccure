"use client";

import dynamic from "next/dynamic";

const ChatDoctorComponents = dynamic(
  () => import("@/pages/doctor-modules/chat-doctor/chatDoctor"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function ChatDoctor(){
    return(
        <><ChatDoctorComponents/></>
    )
}