"use client";

import dynamic from "next/dynamic";

const SocialMediaComponents = dynamic(
  () => import("@/pages/doctor-modules/social-media/socialMedia"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function Reviews(){
    return(
        <><SocialMediaComponents/></>
    )
}