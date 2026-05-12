"use client";

import dynamic from "next/dynamic";

const InvoiceViewComponents = dynamic(
    () => import ("@/pages/other-pages/invoice-view/invoiceView"),
    {
        ssr: false,
        loading: () => <p>Loading Page...</p>,
    }
)

export default function InvoiceView (){
    return(
        <>
            <InvoiceViewComponents />
        </>
    );
}