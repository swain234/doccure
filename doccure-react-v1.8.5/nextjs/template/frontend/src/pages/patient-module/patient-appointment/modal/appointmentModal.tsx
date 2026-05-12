import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const AppointmentModal = () => {
    return (
        <>
            {/* Edit Dependent Modal*/}
            <div className="modal fade custom-modals" id="add_review">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title">Add Review</h3>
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
                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Rating <span className="text-danger">*</span>
                                                </label>
                                                <div className="selection-wrap">
                                                    <div className="d-inline-block">
                                                        <div className="rating-selction">
                                                            <input
                                                                type="radio"
                                                                name="rating"
                                                                defaultValue={5}
                                                                id="rating5"
                                                            />
                                                            <label htmlFor="rating5">
                                                                <i className="fa-solid fa-star" />
                                                            </label>
                                                            <input
                                                                type="radio"
                                                                name="rating"
                                                                defaultValue={4}
                                                                id="rating4"
                                                            />
                                                            <label htmlFor="rating4">
                                                                <i className="fa-solid fa-star" />
                                                            </label>
                                                            <input
                                                                type="radio"
                                                                name="rating"
                                                                defaultValue={3}
                                                                id="rating3"
                                                            />
                                                            <label htmlFor="rating3">
                                                                <i className="fa-solid fa-star" />
                                                            </label>
                                                            <input
                                                                type="radio"
                                                                name="rating"
                                                                defaultValue={2}
                                                                id="rating2"
                                                                defaultChecked
                                                            />
                                                            <label htmlFor="rating2">
                                                                <i className="fa-solid fa-star" />
                                                            </label>
                                                            <input
                                                                type="radio"
                                                                name="rating"
                                                                defaultValue={1}
                                                                id="rating1"
                                                                defaultChecked
                                                            />
                                                            <label htmlFor="rating1">
                                                                <i className="fa-solid fa-star" />
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Comments <span className="text-danger">*</span>
                                                </label>
                                                <textarea
                                                    className="form-control"
                                                    rows={3}
                                                    defaultValue={""}
                                                />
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
                                        Add Review
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* /Edit Dependent Modal*/}
            {/* Edit Dependent Modal*/}
            <div className="modal fade custom-modals" id="view_review">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title">Review Details</h3>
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
                            <div className="modal-body pb-0">
                                <div className="mb-3">
                                    <div className="d-flex justify-content-between flex-wrap gap-3">
                                        <div>
                                            <label className="form-label text-gray-6">Review for</label>
                                            <div className="d-flex align-items-center">
                                                <span className="user-avatar me-2">
                                                    <ImageWithBasePath
                                                        src="assets/img/doctors/doctor-thumb-01.jpg"
                                                        alt="img"
                                                    />
                                                </span>
                                                <h6 className="fs-16 fw-medium">Dr Edalin</h6>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label text-gray-6">Review By </label>
                                            <div className="d-flex align-items-center">
                                                <span className="user-avatar me-2">
                                                    <ImageWithBasePath
                                                        src="assets/img/doctors-dashboard/profile-06.jpg"
                                                        alt="img"
                                                    />
                                                </span>
                                                <h6 className="fs-16 fw-medium">Hendrita</h6>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label text-gray-6">Rating</label>
                                            <div className="d-flex align-items-center rating-list">
                                                <i className="fa-solid fa-star selected" />
                                                <i className="fa-solid fa-star selected" />
                                                <i className="fa-solid fa-star selected" />
                                                <i className="fa-solid fa-star selected" />
                                                <i className="fa-solid fa-star" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-0">
                                    <div className="review-wrap">
                                        <label className="form-label text-gray-6">Review</label>
                                        <p className="mb-0">
                                            Dr. Edalin provided exceptional care and took the time to
                                            listen to my concerns. I’m feeling better than ever and highly
                                            recommend him!"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* /Edit Dependent Modal*/}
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

export default AppointmentModal