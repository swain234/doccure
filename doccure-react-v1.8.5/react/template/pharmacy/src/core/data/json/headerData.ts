// headerData.ts
export interface MenuLink {
  label: string;
  path?: string;
  image?: string;
}

export interface MenuItem {
  label: string;
  path?: string;
  type?: "megamenu" | "submenu";
  children?: MenuItem[];
  links?: MenuLink[];
}

export const headerData: MenuItem[] = [
  {
    label: "Home",
    type: "megamenu",
    links: [
      { label: "General Home 1", path: "/index", image: "/assets/img/home/home.jpg" },
      { label: "General Home 2", path: "/index-2", image: "/assets/img/home/home-01.jpg" },
      { label: "Dental", path: "/index-3", image: "/assets/img/home/home-02.jpg" },
      { label: "Pediatrics", path: "/index-4", image: "/assets/img/home/home-03.jpg" },
      { label: "ENT", path: "/index-5", image: "/assets/img/home/home-04.jpg" },
      { label: "Veterinary", path: "/index-6", image: "/assets/img/home/home-05.jpg" },
      { label: "Cardiology", path: "/index-7", image: "/assets/img/home/home-06.jpg" },
      { label: "Eye Care", path: "/index-8", image: "/assets/img/home/home-07.jpg" },
      { label: "Home Care", path: "/index-9", image: "/assets/img/home/home-08.jpg" },
      { label: "Fertility", path: "/index-10", image: "/assets/img/home/home-09.jpg" },
      { label: "Cosmetic Surgery", path: "/index-11", image: "/assets/img/home/home-10.jpg" },
      { label: "Laboratory", path: "/index-12", image: "/assets/img/home/home-11.jpg" },
      { label: "Pharmacy", path: "/index-13", image: "/assets/img/home/home-12.jpg" }
    ]
  },

  {
    label: "Doctors",
    type: "submenu",
    children: [
      { label: "Doctor Dashboard", path: "/doctor-dashboard" },
      { label: "Appointments", path: "/appointments" },
      { label: "Available Timing", path: "/available-timings" },
      { label: "Patients List", path: "/my-patients" },
      { label: "Chat", path: "/chat-doctor" },
      { label: "Invoices", path: "/invoices" },
      { label: "Profile Settings", path: "/doctor-profile-settings" }
    ]
  }
];
