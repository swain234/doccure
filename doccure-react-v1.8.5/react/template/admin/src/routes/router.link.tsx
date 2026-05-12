import { Navigate, Route } from "react-router";
import { all_routes } from "./all_routes";
import { lazy, Suspense } from "react";
const AdminDashboard = lazy(() => import("../pages/dashboard"));
const AdminLogin = lazy(() => import("../pages/login"));
const AppointmentList = lazy(() => import("../pages/dashboard/AppointmentList"));
const AdminSpecialities = lazy(() => import("../pages/specialities"));
const AdminDoctors = lazy(() => import("../pages/doctors"));
const AdminPatients = lazy(() => import("../pages/patients"));
const AdminReviews = lazy(() => import("../pages/reviews"));
const AdminTransaction = lazy(() => import("../pages/transaction"));
const AdminSettings = lazy(() => import("../pages/settings"));
const AdminInvoiceReport = lazy(
  () => import("../pages/Reports/InvoiceReport/InvoiceReport")
);
const AdminProfile = lazy(() => import("../pages/profile/Profile"));
const AdminRegister = lazy(() => import("../pages/register"));
const AdminForgotPassword = lazy(() => import("../pages/forgotpassword"));
const AdminLockscreen = lazy(() => import("../pages/lockscreen"));
const AdminError404 = lazy(() => import("../pages/error404"));
const AdminError500 = lazy(() => import("../pages/error500"));
const AdminBlankPage = lazy(() => import("../pages/blankpage"));
const AdminComponents = lazy(() => import("../pages/component"));
const AdminBasicInput = lazy(() => import("../pages/forms/baiscinput"));
const AdminFormInput = lazy(() => import("../pages/forms/forminput"));
const AdminHorizontalForm = lazy(() => import("../pages/forms/formhorizontal"));
const AdminVerticalForm = lazy(() => import("../pages/forms/formvertical"));
const FormMask = lazy(() => import("../pages/forms/formask"));
const AdminFormValidation = lazy(
  () => import("../pages/forms/formvalidation")
);
const AdminBasictables = lazy(() => import("../pages/basictables"));
const AdminDatatables = lazy(() => import("../pages/datatables"));

const route = all_routes;

const suspenseFallback = <div></div>;

export const publicRoutes = [
  {
    path: "/",
    name: "Root",
    element: <Navigate to={route.adminDashboard} />,
    route: Route,
  },
  {
    id: "1",
    path: route.adminDashboard,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminDashboard />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "2",
    path: route.adminAppointmentList,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AppointmentList />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "3",
    path: route.adminspecialities,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminSpecialities />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "4",
    path: route.adminDoctorList,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminDoctors />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "5",
    path: route.adminPatientList,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminPatients />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "6",
    path: route.adminReviews,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminReviews />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "7",
    path: route.adminTransactionsList,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminTransaction />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "8",
    path: route.adminSettings,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminSettings />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "9",
    path: route.adminInvoicerepot,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminInvoiceReport />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "10",
    path: route.adminProfile,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminProfile />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
];

export const authRoutes = [
  {
    id: "1",
    path: route.adminLogin,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminLogin />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "2",
    path: route.adminRegister,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminRegister />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "3",
    path: route.adminForgotPassword,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminForgotPassword />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "4",
    path: route.adminLockscreen,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminLockscreen />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "5",
    path: route.adminError404,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminError404 />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "6",
    path: route.adminError500,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminError500 />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "7",
    path: route.adminBlankPage,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminBlankPage />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "8",
    path: route.adminComponents,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminComponents />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "9",
    path: route.adminBasicInput,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminBasicInput />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "10",
    path: route.adminFormInputGroup,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminFormInput />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "11",
    path: route.adminFormHorizontal,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminHorizontalForm />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "12",
    path: route.adminFormVertical,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminVerticalForm />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "13",
    path: route.adminFormMask,
    element: (
      <Suspense fallback={suspenseFallback}>
        <FormMask />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "14",
    path: route.adminFormValidation,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminFormValidation />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "15",
    path: route.adminTablesBasic,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminBasictables />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
  {
    id: "16",
    path: route.adminDataTables,
    element: (
      <Suspense fallback={suspenseFallback}>
        <AdminDatatables />
      </Suspense>
    ),
    route: Route,
    meta_title: "Doccure",
  },
];
