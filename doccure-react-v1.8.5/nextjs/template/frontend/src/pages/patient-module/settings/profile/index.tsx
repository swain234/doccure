
import ImageWithBasePath from "@/components/image-with-base-path";
import PatientSidebar from "@/components/custom-sidebar/patientSidebar";
import { all_routes } from "@/routes/all_routes";
import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import CommonSelect from "@/components/common-select/commonSelect";
import Link from "next/link";

const ProfileComponent = () => {

  const BloodGroup = [
    { value: "", label: "Select" },
    { value: "B+ve", label: "B+ve" },
    { value: "AB+ve", label: "AB+ve" },
    { value: "B-ve", label: "B-ve" },
    { value: "O+ve", label: "O+ve" },
    { value: "O-ve", label: "O-ve" },
  ];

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
                    Patient
                  </li>
                  <li className="breadcrumb-item active">Settings</li>
                </ol>
                <h2 className="breadcrumb-title">Settings</h2>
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
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <PatientSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <nav className="settings-tab mb-1">
                <ul className="nav nav-tabs-bottom" role="tablist">
                  <li className="nav-item" role="presentation">
                    <Link className="nav-link active" href={all_routes.patientProfileSettings}>
                      Profile
                    </Link>
                  </li>
                  <li className="nav-item" role="presentation">
                    <Link className="nav-link" href={all_routes.patientChangePassword}>
                      Change Password
                    </Link>
                  </li>
                  <li className="nav-item" role="presentation">
                    <Link className="nav-link" href={all_routes.patientTwoFactor}>
                      2 Factor Authentication
                    </Link>
                  </li>
                  <li className="nav-item" role="presentation">
                    <Link className="nav-link" href={all_routes.patientDeleteAccount}>
                      Delete Account
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="card">
                <div className="card-body">
                  <div className="border-bottom pb-3 mb-3">
                    <h5>Profile Settings</h5>
                  </div>
                  <form>
                    <div className="setting-card">
                      <label className="form-label mb-2">Profile Photo</label>
                      <div className="change-avatar img-upload">
                        <div className="profile-img">
                          <i className="fa-solid fa-file-image" />
                        </div>
                        <div className="upload-img">
                          <div className="imgs-load d-flex align-items-center">
                            <div className="change-photo">
                              Upload New
                              <input type="file" className="upload" />
                            </div>
                            <Link href="#" className="upload-remove">
                              Remove
                            </Link>
                          </div>
                          <p>
                            Your Image should Below 4 MB, Accepted format
                            jpg,png,svg
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="setting-title">
                      <h6>Information</h6>
                    </div>
                    <div className="setting-card">
                      <div className="row">
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              First Name <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Last Name <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Date of Birth <span className="text-danger">*</span>
                            </label>
                            <CommonDatePicker />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Phone Number <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Email Address <span className="text-danger">*</span>
                            </label>
                            <input type="email" className="form-control" />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Blood Group <span className="text-danger">*</span>
                            </label>

                            <CommonSelect
                              options={BloodGroup}
                              className="select"
                              defaultValue={BloodGroup[0]}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="setting-title">
                      <h6>Address</h6>
                    </div>
                    <div className="setting-card">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Address <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              City <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              State <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Country <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Pincode <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="modal-btn text-end">
                      <Link href="#" className="btn btn-md btn-light rounded-pill">
                        Cancel
                      </Link>
                      <button
                        type="submit"
                        className="btn btn-md btn-primary-gradient rounded-pill"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>

  );
};

export default ProfileComponent;
