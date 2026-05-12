"use client";

import dynamic from "next/dynamic";

const ProductsComponent = dynamic(
  () => import("@/pages/products/products"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Products(){
    return(
        <><ProductsComponent/></>
    )
}