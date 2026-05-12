"use client";

import dynamic from "next/dynamic";

const MapListComponent = dynamic(
  () => import("@/pages/patient-module/map-list/mapList"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function MapList() {
  return (
    <>
      <MapListComponent />
    </>
  );
}
