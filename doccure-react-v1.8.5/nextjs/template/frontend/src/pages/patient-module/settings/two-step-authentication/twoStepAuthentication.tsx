import PatientSidebar from "@/components/custom-sidebar/patientSidebar"
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const TwoStepAuthenticationComponent = () => {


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
            <div className="content doctor-content">
                <div className="container">
                    <div className="row">
                        {/* Sidebar */}
                        <div className="col-lg-4 col-xl-3 theiaStickySidebar">
                        <PatientSidebar />
                        </div>
                        {/* /Sidebar */}

                        {/* Main Content */}
                        <div className="col-lg-8 col-xl-9">
                            <nav className="settings-tab mb-1">
                                <ul className="nav nav-tabs-bottom" role="tablist">
                                    <li className="nav-item" role="presentation">
                                        <Link className="nav-link" href={all_routes.patientProfileSettings}>
                                            Profile
                                        </Link>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <Link className="nav-link" href={all_routes.patientChangePassword}>
                                            Change Password
                                        </Link>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <Link
                                            className="nav-link active"
                                            href={all_routes.patientTwoFactor}
                                        >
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

                            <div className="card mb-0">
                                <div className="card-body">
                                    <div className="border-bottom d-flex align-items-center justify-content-between gap-3 flex-wrap pb-3 mb-3">
                                        <h5>2 Factor Authentication</h5>

                                        <div className="status-toggle">
                                            <input
                                                type="checkbox"
                                                id="status_2"
                                                className="check"
                                                defaultChecked
                                            />
                                            <label htmlFor="status_2" className="checktoggle">
                                                checkbox
                                            </label>
                                        </div>
                                    </div>

                                    {/* Email 2FA */}
                                    <div className="card">
                                        <div className="card-body">
                                            <form>
                                                <div className="mb-3">
                                                    <h6 className="mb-1">Set up using an Email</h6>
                                                    <p className="fs-14">
                                                        Enter your Email which we send you code
                                                    </p>
                                                </div>

                                                <div className="mb-3 pb-3 border-bottom">
                                                    <label className="form-label">
                                                        Email Address <span className="text-danger">*</span>
                                                    </label>

                                                    <div className="d-flex align-items-center w-100 gap-2">
                                                        <div className="flex-grow-1">
                                                            <input type="text" className="form-control" />
                                                        </div>

                                                        <div>
                                                            <button className="btn btn-md btn-primary-gradient rounded-pill">
                                                                Continue
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <label className="form-label">
                                                    Enter the code generated by Email
                                                </label>

                                                <div
                                                    className="digit-group login-form-control"
                                                    data-group-name="digits"
                                                    data-autosubmit="false"
                                                >
                                                    <div className="otp-box setting-otp">
                                                        <div className="mb-2">
                                                            <input id="digit-1" maxLength={1} />
                                                            <input id="digit-2" maxLength={1} />
                                                            <input id="digit-3" maxLength={1} />
                                                            <input id="digit-4" maxLength={1} />
                                                        </div>
                                                    </div>
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="btn btn-md btn-primary-gradient rounded-pill"
                                                >
                                                    Submit
                                                </button>
                                            </form>
                                        </div>
                                    </div>

                                    {/* SMS 2FA */}
                                    <div className="card mb-0">
                                        <div className="card-body">
                                            <form>
                                                <div className="mb-3">
                                                    <h6 className="mb-1">Set up using an SMS</h6>
                                                    <p className="fs-14">
                                                        Enter your phone number which we send you code
                                                    </p>
                                                </div>

                                                <div className="mb-3 pb-3 border-bottom">
                                                    <label className="form-label">
                                                        Phone Number{" "}
                                                        <span className="text-danger">*</span>
                                                    </label>

                                                    <div className="d-flex align-items-center w-100 gap-2">
                                                        <div className="flex-grow-1">
                                                            <input type="text" className="form-control" />
                                                        </div>

                                                        <div>
                                                            <Link
                                                                href="#"
                                                                className="btn btn-md btn-primary-gradient rounded-pill"
                                                                data-bs-target="#success-modal"
                                                                data-bs-toggle="modal"
                                                            >
                                                                Continue
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>

                                                <label className="form-label">
                                                    Enter the code generated by SMS
                                                </label>

                                                <div
                                                    className="digit-group login-form-control"
                                                    data-group-name="digits"
                                                    data-autosubmit="false"
                                                >
                                                    <div className="otp-box setting-otp">
                                                        <div className="mb-2">
                                                            <input id="digit-sms-1" maxLength={1} />
                                                            <input id="digit-sms-2" maxLength={1} />
                                                            <input id="digit-sms-3" maxLength={1} />
                                                            <input id="digit-sms-4" maxLength={1} />
                                                        </div>
                                                    </div>
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="btn btn-md btn-primary-gradient rounded-pill"
                                                >
                                                    Submit
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* /Main Content */}
                    </div>
                </div>
            </div>
            {/* /Page Content */}
        </>

    )
}

export default TwoStepAuthenticationComponent
