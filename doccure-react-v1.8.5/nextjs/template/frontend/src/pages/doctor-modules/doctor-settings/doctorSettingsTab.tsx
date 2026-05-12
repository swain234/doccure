import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DoctorSettingsTab = () => {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path ? "nav-link active" : "nav-link";

  return (
    <div className="setting-tab">
      <div className="appointment-tabs">
        <ul className="nav">
          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorProfileSettings)}
              href={all_routes.doctorProfileSettings}
            >
              Basic Details
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorExperienceSettings)}
              href={all_routes.doctorExperienceSettings}
            >
              Experience
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorEducationSettings)}
              href={all_routes.doctorEducationSettings}
            >
              Education
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorAwardsSettings)}
              href={all_routes.doctorAwardsSettings}
            >
              Awards
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorInsuranceSettings)}
              href={all_routes.doctorInsuranceSettings}
            >
              Insurances
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorClinicsSettings)}
              href={all_routes.doctorClinicsSettings}
            >
              Clinics
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={isActive(all_routes.doctorBusinessSettings)}
              href={all_routes.doctorBusinessSettings}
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
