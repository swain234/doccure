"use client";
import dynamic from "next/dynamic";

const AvailableTimingsComponent = dynamic(
  () => import("@/pages/doctor-modules/available-timings/availableTimings"),
  { 
    ssr: false,
    loading: () => <p>Loading dashboard...</p>
  }
);
export default function AvailableTimings(){
    return(
        <><AvailableTimingsComponent/></>
    )
}