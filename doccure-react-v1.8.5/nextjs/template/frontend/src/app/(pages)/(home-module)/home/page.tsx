"use client";

import dynamicImport from "next/dynamic";

// Prevent static generation
export const dynamic = 'force-dynamic';

const HomeOneComponent = dynamicImport(
  () => import("@/pages/home-modules/home-one/homeOne"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function HomeOne() {
  return (
    <>
      <HomeOneComponent />
    </>
  );
}
