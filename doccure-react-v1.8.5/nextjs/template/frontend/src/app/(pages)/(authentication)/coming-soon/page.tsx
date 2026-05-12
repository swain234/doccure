"use client";

import dynamic from "next/dynamic";

const ComingsoonComponents = dynamic(
  () => import("@/pages/authentication/coming soon/index"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Comingsoon() {
  return (
    <>
      <ComingsoonComponents />
    </>
  );
}
