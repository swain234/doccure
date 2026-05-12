"use client";

import dynamic from "next/dynamic";

const AboutUsComponents = dynamic(
  () => import("@/pages/other-pages/about-us/aboutUs"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function AboutUs() {
  return (
    <>
      <AboutUsComponents />
    </>
  );
}
