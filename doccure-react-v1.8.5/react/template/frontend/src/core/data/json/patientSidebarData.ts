import { all_routes } from "@/routes/all_routes";

export interface PatientSidebarItem {
  label: string;
  path: string;
  icon: string;
  badge?: number;
  relativeLinks?: string[]; // Array of paths that should keep this menu item active
}

export const patientSidebarData: PatientSidebarItem[] = [
  {
    label: "Dashboard",
    path: all_routes.patientDashboard,
    icon: "isax isax-category-2",
  },
  {
    label: "My Appointments",
    path: all_routes.patientAppointments,
    icon: "isax isax-calendar-1",
  },
  {
    label: "Favourites",
    path: all_routes.favourites,
    icon: "isax isax-star-1",
  },
  {
    label: "Dependants",
    path: all_routes.patientDependants,
    icon: "isax isax-user-octagon",
  },
  {
    label: "Medical Records",
    path: all_routes.patientMedicalRecords,
    icon: "isax isax-note-21",
  },
  {
    label: "Wallet",
    path: all_routes.patientAccounts,
    icon: "isax isax-wallet-2",
  },
  {
    label: "Invoices",
    path: all_routes.patientInvoices,
    icon: "isax isax-document-text",
  },
  {
    label: "Message",
    path: all_routes.chat,
    icon: "isax isax-messages-1",
    badge: 7,
  },
  {
    label: "Vitals",
    path: all_routes.patientMedicalDetails,
    icon: "isax isax-note-1",
  },
  {
    label: "Settings",
    path: all_routes.patientProfileSettings,
    icon: "isax isax-setting-2",
  },
  {
    label: "Logout",
    path: all_routes.login,
    icon: "isax isax-logout",
  },
];
