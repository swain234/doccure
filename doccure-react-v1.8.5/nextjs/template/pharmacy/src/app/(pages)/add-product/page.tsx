"use client";

import dynamic from "next/dynamic";

const AddProductComponent = dynamic(
  () => import("@/pages/add-product/addProduct"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function AddProduct(){
    return(
        <><AddProductComponent/></>
    )
}