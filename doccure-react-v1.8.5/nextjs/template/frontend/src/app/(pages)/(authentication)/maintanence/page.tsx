"use client";

import dynamic from "next/dynamic";

const MaintenanceComponents = dynamic(
  () => import("@/pages/authentication/maintanence/index"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Maintenance() {
  return (
    <>
      <MaintenanceComponents />
    </>
  );
}
