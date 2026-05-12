"use client";

import dynamic from "next/dynamic";

const BlogGridComponent = dynamic(
  () => import("@/pages/blog/blog-grid"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function BlogGrid(){
    return(
        <><BlogGridComponent/></>
    )
}