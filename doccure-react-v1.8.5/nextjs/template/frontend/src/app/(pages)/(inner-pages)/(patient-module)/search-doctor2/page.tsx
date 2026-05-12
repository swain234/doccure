"use client";

import dynamic from "next/dynamic";

const SearchDoctor2Component = dynamic(
  () => import("@/pages/patient-module/searchdoctor/search-doctor2"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function SearchDoctor2() {
  return (
    <>
      <SearchDoctor2Component />
    </>
  );
}
