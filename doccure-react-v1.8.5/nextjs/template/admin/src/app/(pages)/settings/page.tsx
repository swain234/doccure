"use client";

import dynamic from "next/dynamic";

const SettingsComponent = dynamic(() => import("@/pages/settings/settings"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function Settings() {
  return (
    <>
      <SettingsComponent />
    </>
  );
}
