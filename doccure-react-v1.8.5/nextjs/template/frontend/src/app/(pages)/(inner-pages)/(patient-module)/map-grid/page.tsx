"use client";

import dynamic from "next/dynamic";

const MapGridComponent = dynamic(
  () => import("@/pages/patient-module/map-grid/mapGrid"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function MapGrid() {
  return (
    <>
      <MapGridComponent />
    </>
  );
}
