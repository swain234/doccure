"use client";

import dynamic from "next/dynamic";

const TablesBasicComponent = dynamic(
  () => import("@/pages/tables-basic/tablesBasic"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function TablesBasic() {
  return (
    <>
      <TablesBasicComponent />
    </>
  );
}
