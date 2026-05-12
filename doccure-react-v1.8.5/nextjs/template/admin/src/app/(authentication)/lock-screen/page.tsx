"use client";

import dynamic from "next/dynamic";

const LockScreenComponent = dynamic(
  () => import("@/pages/authentication/lock-screen/lockScreen"),
  {
    ssr: false,
    loading: () => <p>Loading dashboard...</p>,
  }
);
export default function LockScreen() {
  return (
    <>
      <LockScreenComponent />
    </>
  );
}
