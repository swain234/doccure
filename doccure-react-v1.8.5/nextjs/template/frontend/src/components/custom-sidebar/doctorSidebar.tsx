"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { doctorSidebarData } from "@/core/data/json/doctorSidebarData";
import CommonSelect from "../common-select/commonSelect";
import { Availability } from "@/core/data/json/selectOption";
import { usePathname } from "next/navigation";
import Link from "next/link";

const DoctorSidebar = () => {
  const location = usePathname() ?? '';

  const isActive = (item: typeof doctorSidebarData[0]) => {
    const itemPath = item.path;

    // Check if current path matches the item path exactly
    if (location === itemPath) {
      return true;
    }

    // Treat nested/relative routes as active (e.g. /appointments/123 keeps Appointments active)
    if (location?.startsWith(`${itemPath}/`)) {
      return true;
    }

    // Check relative links - if current path matches any relative link, mark as active
    if (item.relativeLinks && item.relativeLinks.includes(location)) {
      return true;
    }

    return false;
  };

  return (
    <div className="profile-sidebar doctor-sidebar profile-sidebar-new theiaStickySidebar">
      {/* Profile Info */}
      <div className="widget-profile pro-widget-content">
        <div className="profile-info-widget">
          <Link href="/doctor-profile" className="booking-doc-img">
            <ImageWithBasePath
              src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
              alt="Doctor"
            />
          </Link>
          <div className="profile-det-info">
            <h3>
              <Link href="/doctor-profile">Dr Edalin Hendry</Link>
            </h3>
            <div className="patient-details">
              <h5 className="mb-0">BDS, MDS - Oral & Maxillofacial Surgery</h5>
            </div>
            <span className="badge doctor-role-badge">
              <i className="fa-solid fa-circle"></i> Dentist
            </span>
          </div>
        </div>
      </div>

      {/* Availability */}
      <div className="doctor-available-head">
        <div className="input-block input-block-new">
          <label className="form-label">
            Availability <span className="text-danger">*</span>
          </label>
          <CommonSelect
            options={Availability}
            className="select"
            defaultValue={Availability[0]}
          />
        </div>
      </div>

      {/* Menu */}
      <div className="dashboard-widget">
        <nav className="dashboard-menu">
          <ul>
            {doctorSidebarData.map((item) => (
              <li
                key={item.path}
                className={isActive(item) ? "active" : ""}
              >
                <Link href={item.path}>
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                  {item.badge && (
                    <small className="unread-msg">{item.badge}</small>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default DoctorSidebar;
