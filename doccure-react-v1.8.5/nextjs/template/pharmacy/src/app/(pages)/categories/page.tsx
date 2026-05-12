"use client";

import dynamic from "next/dynamic";

const CategoriesComponent = dynamic(
  () => import("@/pages/categories/categories"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Categories(){
    return(
        <><CategoriesComponent/></>
    )
}