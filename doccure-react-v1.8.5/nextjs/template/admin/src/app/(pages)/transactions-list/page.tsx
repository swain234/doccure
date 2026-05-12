"use client";
import dynamic from "next/dynamic";

const TransactionsComponent = dynamic(
  () => import("@/pages/transaction/transactions"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function TransactionsList() {
  return (
    <>
      <TransactionsComponent />
    </>
  );
}
