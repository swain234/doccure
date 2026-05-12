import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import DoctorSettingsTab from "./doctorSettingsTab";
import { all_routes } from "@/routes/all_routes";
import CommonTagInputs from "@/components/common-tag-input/commonTagInputs";
import { useState } from "react";
import Link from "next/link";
type Membership = {
  id: number;
  title: string;
  about: string;
};
const DoctorProfileSettingsComponents = () => {
  const [tags, setTags] = useState<string[]>(["English German", "Portugese"]);
  const handleTagsChange = (newTags: string[]) => {
    setTags(newTags);
  };
   const [memberships, setMemberships] = useState<Membership[]>([
    { id: 1, title: "", about: "" },
  ]);

  const [nextId, setNextId] = useState(2);

  const addMembership = () => {
    setMemberships((prev) => [
      ...prev,
      { id: nextId, title: "", about: "" },
    ]);
    setNextId((id) => id + 1);
  };

  const deleteMembership = (id: number) => {
    setMemberships((prev) => prev.filter((item) => item.id !== id));
  };

  const updateMembership = (
    id: number,
    field: "title" | "about",
    value: string
  ) => {
    setMemberships((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };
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
                  <li className="breadcrumb-item active">Doctor Profile</li>
                </ol>
                <h2 className="breadcrumb-title">Doctor Profile</h2>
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
      <div className="content doctor-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              {/* Profile Settings */}
              <div className="dashboard-header">
                <h3>Profile Settings</h3>
              </div>
              {/* Settings List */}
              <DoctorSettingsTab />
              {/* /Settings List */}
              <div className="setting-title">
                <h5>Profile</h5>
              </div>
              <form>
                <div className="setting-card">
                  <div className="change-avatar img-upload">
                    <div className="profile-img">
                      <i className="fa-solid fa-file-image" />
                    </div>
                    <div className="upload-img">
                      <h5>Profile Image</h5>
                      <div className="imgs-load d-flex align-items-center">
                        <div className="change-photo">
                          Upload New
                          <input type="file" className="upload" />
                        </div>
                        <Link href="#" className="upload-remove">
                          Remove
                        </Link>
                      </div>
                      <p className="form-text">
                        Your Image should Below 4 MB, Accepted format
                        jpg,png,svg
                      </p>
                    </div>
                  </div>
                </div>
                <div className="setting-title">
                  <h5>Information</h5>
                </div>
                <div className="setting-card">
                  <div className="row">
                    <div className="col-lg-4 col-md-6">
                      <div className="form-wrap">
                        <label className="form-label">
                          First Name <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="form-wrap">
                        <label className="form-label">
                          Last Name <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="form-wrap">
                        <label className="form-label">
                          Display Name <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="form-wrap">
                        <label className="form-label">
                          Designation <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="form-wrap">
                        <label className="form-label">
                          Phone Numbers <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="form-wrap">
                        <label className="form-label">
                          Email Address <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-wrap">
                        <label className="form-label">
                          Known Languages <span className="text-danger">*</span>
                        </label>
                        <div className="input-block input-block-new mb-0">
                          <CommonTagInputs
                            initialTags={tags}
                            onTagsChange={handleTagsChange}
                          />

                          <Link href="#" className="input-text save-btn">
                            Save
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="setting-title">
                  <h5>Memberships</h5>
                </div>
                <div className="setting-card">
                  {memberships.map((item) => (
                    <div key={item.id} className="add-info membership-infos">
                      <div className="row membership-content">
                        <div className="col-lg-3 col-md-6">
                          <div className="form-wrap">
                            <label className="form-label">
                              Title <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Add Title"
                              value={item.title}
                              onChange={(e) =>
                                updateMembership(
                                  item.id,
                                  "title",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>

                        <div className="col-lg-9 col-md-6">
                          <div className="d-flex align-items-center">
                            <div className="form-wrap w-100">
                              <label className="form-label">
                                About Membership
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                value={item.about}
                                onChange={(e) =>
                                  updateMembership(
                                    item.id,
                                    "about",
                                    e.target.value
                                  )
                                }
                              />
                            </div>

                            <div className="form-wrap ms-2">
                              <label className="col-form-label d-block">
                                &nbsp;
                              </label>
                              {memberships.length > 1 && (
                                <Link
                                  href="#"
                                  className="trash-icon trash"
                                  onClick={() => deleteMembership(item.id)}
                                >
                                  Delete
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Add New button ALWAYS at bottom */}
                  <div className="text-end">
                    <Link
                      href="#"
                      className="add-membership-info more-item"
                      onClick={addMembership}
                    >
                      Add New
                    </Link>
                  </div>
                </div>
                <div className="modal-btn text-end">
                  <Link href="#" className="btn btn-gray">
                    Cancel
                  </Link>
                  <button type="submit" className="btn btn-primary prime-btn">
                    Save Changes
                  </button>
                </div>
              </form>
              {/* /Profile Settings */}
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default DoctorProfileSettingsComponents;
