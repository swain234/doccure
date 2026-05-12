"use client";

import dynamic from "next/dynamic";

const BlogDetailsComponent = dynamic(
  () => import("@/pages/blog/blogDetails"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function BlogDetails(){
    return(
        <><BlogDetailsComponent/></>
    )
}