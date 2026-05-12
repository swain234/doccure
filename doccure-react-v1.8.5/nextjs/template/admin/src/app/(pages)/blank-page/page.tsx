"use client";

import dynamic from "next/dynamic";

const BlankPageComponent = dynamic(
  () => import("@/pages/blank-page/blankPage"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function BlankPage() {
  return (
    <>
      <BlankPageComponent />
    </>
  );
}
