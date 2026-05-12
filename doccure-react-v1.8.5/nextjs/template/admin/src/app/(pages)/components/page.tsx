"use client";

import dynamic from "next/dynamic";

const ComponentsUi = dynamic(() => import("@/pages/components/components"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function Components() {
  return (
    <>
      <ComponentsUi />
    </>
  );
}
