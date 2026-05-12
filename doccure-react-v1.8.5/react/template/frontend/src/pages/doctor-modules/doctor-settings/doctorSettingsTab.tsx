import { all_routes } from "@/routes/all_routes";
import { Link, useLocation } from "react-router";

const DoctorSettingsTab = () => {
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <div className="setting-tab">
      <div className="appointment-tabs">
        <ul className="nav">
          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorProfileSettings)}
              to={all_routes.doctorProfileSettings}
            >
              Basic Details
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorExperienceSettings)}
              to={all_routes.doctorExperienceSettings}
            >
              Experience
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorEducationSettings)}
              to={all_routes.doctorEducationSettings}
            >
              Education
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorAwardsSettings)}
              to={all_routes.doctorAwardsSettings}
            >
              Awards
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorInsuranceSettings)}
              to={all_routes.doctorInsuranceSettings}
            >
              Insurances
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorClinicsSettings)}
              to={all_routes.doctorClinicsSettings}
            >
              Clinics
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorBusinessSettings)}
              to={all_routes.doctorBusinessSettings}
            >
              Business Hours
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DoctorSettingsTab;
