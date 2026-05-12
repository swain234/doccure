import { all_routes } from "@/routes/all_routes";

export interface DoctorSidebarItem {
  label: string;
  path: string;
  icon: string;
  badge?: number;
  relativeLinks?: string[]; // Array of paths that should keep this menu item active
}

export const doctorSidebarData: DoctorSidebarItem[] = [
  {
    label: "Dashboard",
    path: all_routes.doctorDashboard,
    icon: "isax isax-category-2",
  },
  {
    label: "Requests",
    path: all_routes.doctorRequest,
    icon: "isax isax-clipboard-tick",
    badge: 2,
  },
  {
    label: "Appointments",
    path: all_routes.doctorAppointments,
    icon: "isax isax-calendar-1",
    relativeLinks: [
      all_routes.doctorAppointmentsGrid,
      all_routes.doctorUpcomingAppointment,
      all_routes.doctorAppointmentsStart,
    ],
  },
  {
    label: "Available Timings",
    path: all_routes.doctorAvailableTimings,
    icon: "isax isax-calendar-tick",
  },
  {
    label: "My Patients",
    path: all_routes.doctorMypatients,
    icon: "fa-solid fa-user-injured",
    relativeLinks: [all_routes.patientDetails],
  },
  {
    label: "Specialties & Services",
    path: all_routes.doctorSpecialities,
    icon: "isax isax-clock",
  },
  {
    label: "Reviews",
    path: all_routes.reviews,
    icon: "isax isax-star-1",
  },
  {
    label: "Accounts",
    path: all_routes.doctorAccounts,
    icon: "isax isax-profile-tick",
  },
  {
    label: "Invoices",
    path: all_routes.doctorInvoices,
    icon: "isax isax-document-text",
  },
  {
    label: "Payout Settings",
    path: all_routes.doctorPayment,
    icon: "fa-solid fa-money-bill-1",
  },
  {
    label: "Message",
    path: all_routes.doctorChat,
    icon: "isax isax-messages-1",
    badge: 7,
  },
  {
    label: "Blog",
    path: all_routes.doctorBlog,
    icon: "isax isax-grid-5",
     relativeLinks: [
      all_routes.doctorAddBlog,
      all_routes.doctorPendingBlog,
      all_routes.editBlog,
    ],
  },
  {
    label: "Profile Settings",
    path: all_routes.doctorProfileSettings,
    icon: "isax isax-setting-2",
    relativeLinks: [
      all_routes.doctorEducationSettings,
      all_routes.doctorExperienceSettings,
      all_routes.doctorAwardsSettings,
      all_routes.doctorInsuranceSettings,
      all_routes.doctorClinicsSettings,
      all_routes.doctorBusinessSettings,
    ],
  },
  {
    label: "Social Media",
    path: all_routes.doctorSocialMedia,
    icon: "fa-solid fa-shield-halved",
  },
  {
    label: "Change Password",
    path: all_routes.doctorChangePassword,
    icon: "isax isax-key",
  },
  {
    label: "Logout",
    path: all_routes.login,
    icon: "isax isax-logout",
  },
];
