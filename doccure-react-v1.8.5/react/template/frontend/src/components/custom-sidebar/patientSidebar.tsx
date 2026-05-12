import { Link, useLocation } from "react-router";
import ImageWithBasePath from "@/components/image-with-base-path";
import { patientSidebarData } from "@/core/data/json/patientSidebarData";


const PatientSidebar = () => {
  const location = useLocation();

  const isActive = (item: typeof patientSidebarData[0]) => {
    const itemPath = item.path;

    // Check if current path matches the item path exactly
    if (location.pathname === itemPath) {
      return true;
    }

    // Treat nested/relative routes as active (e.g. /appointments/123 keeps Appointments active)
    if (location.pathname.startsWith(`${itemPath}/`)) {
      return true;
    }

    // Check relative links - if current path matches any relative link, mark as active
    if (item.relativeLinks && item.relativeLinks.includes(location.pathname)) {
      return true;
    }

    return false;
  };

  return (
    <div className="profile-sidebar patient-sidebar profile-sidebar-new">
      {/* Profile Info */}
      <div className="widget-profile pro-widget-content">
        <div className="profile-info-widget">
          <Link to="/profile-settings" className="booking-doc-img">
            <ImageWithBasePath
              src="assets/img/doctors-dashboard/profile-06.jpg"
              alt="Patient"
            />
          </Link>

          <div className="profile-det-info">
            <h3>
              <Link to="/profile-settings">Hendrita Hayes</Link>
            </h3>

            <div className="patient-details">
              <h5 className="mb-0">Patient ID : PT254654</h5>
            </div>

            <span>
              Female <i className="fa-solid fa-circle"></i> 32 years 03 Months
            </span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="dashboard-widget">
        <nav className="dashboard-menu">
          <ul>
            {patientSidebarData.map((item) => (
              <li
                key={item.path}
                className={isActive(item) ? "active" : ""}
              >
                <Link to={item.path}>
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

export default PatientSidebar;
