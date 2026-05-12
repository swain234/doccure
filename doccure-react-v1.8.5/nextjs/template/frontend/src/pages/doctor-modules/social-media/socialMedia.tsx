import CommonSelect from "@/components/common-select/commonSelect";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Facebook } from "@/core/data/json/selectOption";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const SocialMediaComponents = () => {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <div className="row align-items-center inner-banner">
            <div className="col-md-12 col-12 text-center">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.home}>
                      <i className="isax isax-home-15" />
                    </Link>
                  </li>
                  <li className="breadcrumb-item" aria-current="page">
                    Doctor
                  </li>
                  <li className="breadcrumb-item active">Social Media</li>
                </ol>
                <h2 className="breadcrumb-title">Social Media</h2>
              </nav>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg">
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-01.png"
            alt="img"
            className="breadcrumb-bg-01"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-02.png"
            alt="img"
            className="breadcrumb-bg-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-04"
          />
        </div>
      </div>
      {/* /Breadcrumb */}
      {/* Page Content */}
      <div className="content doctor">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <h3>Social Media</h3>
              </div>
              <div className="add-btn text-end mb-4">
                <Link
                  href="#"
                  className="btn btn-primary prime-btn add-social-media"
                >
                  Add New Social Media
                </Link>
              </div>
              <form className="social-media-form">
                <div className="social-media-links d-flex align-items-center">
                  <div className="input-block input-block-new select-social-link">
                    <CommonSelect
                      options={Facebook}
                      className="select"
                      defaultValue={Facebook[0]}
                    />
                  </div>
                  <div className="input-block input-block-new flex-fill">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Add Url"
                    />
                  </div>
                </div>
                <div className="social-media-links d-flex align-items-center">
                  <div className="input-block input-block-new select-social-link">
                    <CommonSelect
                      options={Facebook}
                      className="select"
                      defaultValue={Facebook[3]}
                    />
                  </div>
                  <div className="input-block input-block-new flex-fill">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Add Url"
                    />
                  </div>
                </div>
                <div className="social-media-links d-flex align-items-center">
                  <div className="input-block input-block-new select-social-link">
                    <CommonSelect
                      options={Facebook}
                      className="select"
                      defaultValue={Facebook[2]}
                    />
                  </div>
                  <div className="input-block input-block-new flex-fill">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Add Url"
                    />
                  </div>
                </div>
                <div className="social-media-links d-flex align-items-center">
                  <div className="input-block input-block-new select-social-link">
                    <CommonSelect
                      options={Facebook}
                      className="select"
                      defaultValue={Facebook[3]}
                    />
                  </div>
                  <div className="input-block input-block-new flex-fill">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Add Url"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default SocialMediaComponents;
