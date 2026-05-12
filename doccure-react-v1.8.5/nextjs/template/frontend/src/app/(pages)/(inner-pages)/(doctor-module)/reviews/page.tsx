"use client";

import dynamic from "next/dynamic";

const ReviewsComponents = dynamic(
  () => import("@/pages/doctor-modules/reviews/reviews"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function Reviews(){
    return(
        <><ReviewsComponents/></>
    )
}