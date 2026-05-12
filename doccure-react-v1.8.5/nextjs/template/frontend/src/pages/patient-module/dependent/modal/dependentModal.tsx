import CommonDatePicker from "@/components/common-date-picker/commonDatePicker"
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const DependentModal = () => {
    return (
        <>
            {/* Add Dependent Modal*/}
            <div className="modal fade custom-modals" id="add_dependent">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title">Add Dependant</h3>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                                <i className="fa-solid fa-xmark" />
                            </button>
                        </div>
                        <form action="#">
                            <div className="add-dependent">
                                <div className="modal-body pb-0">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-wrap pb-0">
                                                <label className="form-label">Profile Photo </label>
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
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Name <span className="text-danger">*</span>
                                                </label>
                                                <input type="text" className="form-control" />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Relationship <span className="text-danger">*</span>
                                                </label>
                                                <input type="text" className="form-control" />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Date of Birth <span className="text-danger">*</span>
                                                </label>
                                                <CommonDatePicker />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Select Gender <span className="text-danger">*</span>
                                                </label>
                                                <div className="radio-selection d-flex border">
                                                    <div className="flex-grow-1">
                                                        <input
                                                            type="radio"
                                                            className="btn-check"
                                                            name="options"
                                                            id="option1"
                                                            autoComplete="off"
                                                            defaultChecked
                                                        />
                                                        <label className="btn btn-white" htmlFor="option1">
                                                            Male
                                                        </label>
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <input
                                                            type="radio"
                                                            className="btn-check"
                                                            name="options"
                                                            id="option2"
                                                            autoComplete="off"
                                                        />
                                                        <label className="btn btn-white" htmlFor="option2">
                                                            Female
                                                        </label>
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <input
                                                            type="radio"
                                                            className="btn-check"
                                                            name="options"
                                                            id="option3"
                                                            autoComplete="off"
                                                        />
                                                        <label className="btn btn-white" htmlFor="option3">
                                                            Others
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <div className="modal-btn text-end">
                                    <Link
                                        href="#"
                                        className="btn btn-md btn-dark rounded-pill"
                                        data-bs-toggle="modal"
                                        data-bs-dismiss="modal"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        className="btn btn-md btn-primary-gradient rounded-pill"
                                    >
                                        Add Dependant
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* /Add Dependent Modal*/}
            {/* Edit Dependent Modal*/}
            <div className="modal fade custom-modals" id="edit_dependent">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title">Edit Dependant</h3>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                                <i className="fa-solid fa-xmark" />
                            </button>
                        </div>
                        <form action="#">
                            <div className="add-dependent">
                                <div className="modal-body pb-0">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-wrap pb-0">
                                                <label className="form-label">Profile Photo </label>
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
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Name <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    defaultValue="Laura"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Relationship <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    defaultValue="Mother"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    DOB <span className="text-danger">*</span>
                                                </label>
                                                <CommonDatePicker />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-wrap">
                                                <label className="form-label">
                                                    Select Gender <span className="text-danger">*</span>
                                                </label>
                                                <div className="radio-selection d-flex border">
                                                    <div className="flex-grow-1">
                                                        <input
                                                            type="radio"
                                                            className="btn-check"
                                                            name="options"
                                                            id="option1"
                                                            autoComplete="off"
                                                            defaultChecked
                                                        />
                                                        <label className="btn btn-white" htmlFor="option1">
                                                            Male
                                                        </label>
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <input
                                                            type="radio"
                                                            className="btn-check"
                                                            name="options"
                                                            id="option2"
                                                            autoComplete="off"
                                                        />
                                                        <label className="btn btn-white" htmlFor="option2">
                                                            Female
                                                        </label>
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <input
                                                            type="radio"
                                                            className="btn-check"
                                                            name="options"
                                                            id="option3"
                                                            autoComplete="off"
                                                        />
                                                        <label className="btn btn-white" htmlFor="option3">
                                                            Others
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <div className="modal-btn text-end">
                                    <Link
                                        href="#"
                                        className="btn btn-md btn-dark rounded-pill"
                                        data-bs-toggle="modal"
                                        data-bs-dismiss="modal"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        className="btn btn-md btn-primary-gradient rounded-pill"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* /Edit Dependent Modal*/}
            {/* Delete */}
            <div className="modal fade custom-modals" id="delete_modal">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content">
                        <div className="modal-body p-4 text-center">
                            <form>
                                <span className="del-icon mb-2 mx-auto">
                                    <i className="isax isax-trash" />
                                </span>
                                <h3 className="mb-2">Delete Dependent</h3>
                                <p className="mb-3">
                                    Are you sure you want to delete this dependent?
                                </p>
                                <div className="d-flex justify-content-center flex-wrap gap-3">
                                    <Link
                                        href="#"
                                        className="btn btn-md btn-dark rounded-pill"
                                        data-bs-dismiss="modal"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        className="btn btn-md btn-primary-gradient rounded-pill"
                                    >
                                        Yes Delete
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Delete */}
            {/* start offcanvas */}
            <div
                className="offcanvas offcanvas-top search_popup"
                tabIndex={-1}
                id="search_popup"
            >
                <div className="offcanvas-header">
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                    >
                        <i className="isax isax-close-circle" />
                    </button>
                </div>
                <div className="offcanvas-body">
                    <div className="support-item-three w-50">
                        <input
                            type="text"
                            className="inpts"
                            placeholder="Search Your Keywords"
                        />
                        <Link href="#" className="submit btn">
                            {" "}
                            <i className="isax isax-arrow-right-1" />
                        </Link>
                    </div>
                </div>
            </div>
            {/* end offcanvas */}
            {/* start offcanvas */}
            <div
                className="offcanvas offcanvas-offset offcanvas-end support_popup"
                tabIndex={-1}
                id="support_item"
            >
                <div className="offcanvas-header">
                    <Link href={all_routes.home}>
                        <ImageWithBasePath src="assets/img/logo.svg" alt="logo" className="img-fluid logo" />
                    </Link>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                    >
                        <i className="isax isax-close-circle" />
                    </button>
                </div>
                <div className="offcanvas-body">
                    {/* Item 1 */}
                    <div className="about-popup-item">
                        <h3 className="title">About Doccure</h3>
                        <p>
                            Modern healthcare platform designed to simplify the way patients
                            connect with doctors, clinics &amp; medical services.
                        </p>
                        <div className="about-img d-flex align-items-center gap-2 justify-content-between">
                            <Link href="assets/img/banner/about-img-1.jpg" data-fancybox="gallery">
                                <ImageWithBasePath
                                    src="assets/img/banner/about-img-1.jpg"
                                    alt="about-img-1"
                                    className="img-fluid"
                                />
                            </Link>
                            <Link href="assets/img/banner/about-img-2.jpg" data-fancybox="gallery">
                                <ImageWithBasePath
                                    src="assets/img/banner/about-img-2.jpg"
                                    alt="about-img-1"
                                    className="img-fluid"
                                />
                            </Link>
                            <Link href="assets/img/banner/about-img-3.jpg" data-fancybox="gallery">
                                <ImageWithBasePath
                                    src="assets/img/banner/about-img-3.jpg"
                                    alt="about-img-1"
                                    className="img-fluid"
                                />
                            </Link>
                        </div>
                    </div>
                    {/* Item 2 */}
                    <div className="about-popup-item">
                        <h3 className="title">Our Locations</h3>
                        <div className="loction-item mb-3">
                            <h4 className="title">California</h4>
                            <p className="location">1250 Sunset, Los Angeles, CA</p>
                        </div>
                        <div className="loction-item">
                            <h4 className="title">Los Angeles</h4>
                            <p className="location">669 Boulevard, Los Angeles</p>
                        </div>
                    </div>
                    {/* Item 3 */}
                    <div className="about-popup-item">
                        <h3 className="title">Contact Information</h3>
                        <div className="support-item mb-3">
                            <div className="avatar avatar-lg bg-primary rounded-circle">
                                <i className="isax isax-messages-3" />
                            </div>
                            <div>
                                <p className="title">General Inquiries</p>
                                <h5 className="link">info@example.com</h5>
                            </div>
                        </div>
                        <div className="support-item">
                            <div className="avatar avatar-lg bg-primary rounded-circle">
                                <i className="isax isax-call-calling" />
                            </div>
                            <div>
                                <p className="title">Emergency Cases</p>
                                <h5 className="link">+1 24565 89856</h5>
                            </div>
                        </div>
                    </div>
                    {/* Item 3 */}
                    <div className="about-popup-item border-0">
                        <h3 className="title">Follow Us</h3>
                        <ul className="d-flex align-items-center gap-2 social-iyem">
                            <li>
                                <Link href="#" className="social-icon">
                                    <i className="fa-brands fa-facebook" />
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="social-icon">
                                    <i className="fa-brands fa-x-twitter" />
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="social-icon">
                                    <i className="fa-brands fa-instagram" />
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="social-icon">
                                    <i className="fa-brands fa-linkedin" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <ImageWithBasePath
                    src="assets/img/bg/offcanvas-bg.png"
                    alt="element"
                    className="element-01"
                />
            </div>
            {/* end offcanvas */}
        </>

    )
}

export default DependentModal