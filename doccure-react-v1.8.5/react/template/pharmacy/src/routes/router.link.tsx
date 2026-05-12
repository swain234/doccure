import { Navigate, Route } from "react-router";
import { all_routes } from "./all_routes";
import { lazy, Suspense } from "react";
const PharmacyAdminDashboard = lazy(() => import("../pages/dashboard"));
const PharmacyAdminAddProduct = lazy(
  () => import("../pages/Products/addproduct")
);
const PharmacyAdminProductName = lazy(
  () => import("../pages/Products/product")
);
const PharmacyAdminAddPurchase = lazy(
  () => import("../pages/purchase/addpurchase")
);
const PharmacyAdminOutstock = lazy(
  () => import("../pages/Products/outstock")
);
const PharmacyAdminExpired = lazy(
  () => import("../pages/Products/expired")
);
const PharmacyAdminCategories = lazy(
  () => import("../pages/categories")
);
const PharmacyAdminPurchase = lazy(
  () => import("../pages/purchase/purchase")
);
const PharmacyAdminOrders = lazy(
  () => import("../pages/purchase/order")
);
const PharmacyAdminSales = lazy(() => import("../pages/Sales"));
const PharmacyAdminSupplier = lazy(
  () => import("../pages/supplier/supplier")
);
const PharmacyAdminAddSupplier = lazy(
  () => import("../pages/supplier/addsupplier")
);
const PharmacyAdminTransactionList = lazy(
  () => import("../pages/transaction/transaction-list")
);
const PharmacyAdminInvoice = lazy(
  () => import("../pages/transaction/invoice")
);
const PharmacyAdminProfile = lazy(() => import("../pages/profile"));
const PharmacyAdminSettings = lazy(() => import("../pages/settings"));

const AdminLogin = lazy(() => import("../pages/login"));
const AdminForgotPassword = lazy(
  () => import("../pages/forgotpassword")
);
const AdminRegister = lazy(() => import("../pages/register"));
const route = all_routes;

const suspenseFallback = <div></div>;

export const publicRoutes = [
  {
    path: "/",
    name: "Root",
    element: <Navigate to={route.pharmacyAdminDashboard} />,
    route: Route,
  },
  {
    id: "1",
    path: route.pharmacyAdminDashboard,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminDashboard />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "2",
    path: route.pharmacyAdminProducts,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminProductName />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "3",
    path: route.pharmacyAdminAddProducts,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminAddProduct />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "4",
    path: route.pharmacyAdminOutstock,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminOutstock />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "5",
    path: route.pharmacyAdminExpired,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminExpired />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "6",
    path: route.pharmacyAdminCategories,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminCategories />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "7",
    path: route.pharmacyAdminpurchase,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminPurchase />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "8",
    path: route.pharmacyAdminAddPurchase,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminAddPurchase />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "9",
    path: route.pharmacyAdminOrder,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminOrders />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "10",
    path: route.pharmacyAdminSales,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminSales />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "11",
    path: route.pharmacyAdminSupplier,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminSupplier />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "12",
    path: route.pharmacyAdminAddSupplier,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminAddSupplier />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "13",
    path: route.pharmacyAdminTransactionsList,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminTransactionList />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "14",
    path: route.pharmacyAdminInvoiceReport,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminInvoice />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "15",
    path: route.pharmacyAdminProfile,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminProfile />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "16",
    path: route.pharmacyAdminSettings,
    element: (
      <Suspense fallback={suspenseFallback}>
        <PharmacyAdminSettings />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
];

export const authRoutes = [
  {
    id: "1",
    path: route.pharmacyLogin,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminLogin />
      </Suspense>
    ),
    route: Route,
    meta_title: "Sign In",
  },
  {
    id: "2",
    path: route.pharmacyForgotpassword,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminForgotPassword />
      </Suspense>
    ),
    route: Route,
    meta_title: "Sign In",
  },
  {
    id: "3",
    path: route.pharmacyRegister,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminRegister />
      </Suspense>
    ),
    route: Route,
    meta_title: "Sign In",
  },
];
