"use client";

import dynamic from "next/dynamic";

const FaqComponents = dynamic(
  () => import("@/pages/other-pages/faq/faq"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Faq() {
  return (
    <>
      <FaqComponents />
    </>
  );
}
