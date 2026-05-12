"use client";

import dynamic from "next/dynamic";

const TransactionsListComponent = dynamic(
  () => import("@/pages/transactions-list/transactionsList"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function TransactionsList() {
  return (
    <>
      <TransactionsListComponent />
    </>
  );
}
