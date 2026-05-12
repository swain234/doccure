import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"

const MedicinesSection = () => {
    return (
        <>
            {/* Medicines Section Start */}
            <section className="medicines-section-thirteen section pt-0">
                <div className="container">
                    <div
                        className="section-header section-header-thirteen wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title">Seasonal Medicines</h2>
                        <Link href="#" className="btn theme-12-btn">
                            View All
                            <i className="isax isax-arrow-right-1 ms-2" />{" "}
                        </Link>
                    </div>
                    {/* start row */}
                    <div className="row g-4 justify-content-center">
                        {/* Item 1 */}
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div
                                className="medicines-item-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="medicines-content">
                                    <h3 className="custom-title">
                                        <Link href="#">Monsoon Seasonal Medicines (Rainy Season)</Link>
                                    </h3>
                                    <p className="description">
                                        Common issues: fever, flu, infections, dehydration, dengue,
                                        malaria
                                    </p>
                                </div>
                                <Link href="#" className="btn btn-white">
                                    Buy Now{" "}
                                </Link>
                                <div className="medicines-img">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/medicine-img-1.png"
                                        alt="medicines"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="shadow-1" />
                            </div>
                        </div>
                        {/* Item 1 */}
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div
                                className="medicines-item-thirteen two wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="medicines-content">
                                    <h3 className="custom-title">
                                        <Link href="#">
                                            Summer Season — Skin Infection &amp; Humidity Care
                                        </Link>
                                    </h3>
                                    <p className="description">
                                        Foot Infection &amp; Sweat Care, Antibacterial Soaps, Acne
                                        Breakout Care.
                                    </p>
                                </div>
                                <Link href="#" className="btn btn-white">
                                    Buy Now{" "}
                                </Link>
                                <div className="medicines-img">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/medicine-img-2.png"
                                        alt="medicines"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="shadow-1" />
                            </div>
                        </div>
                        {/* Item 1 */}
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div
                                className="medicines-item-thirteen three wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="medicines-content">
                                    <h3 className="custom-title">
                                        <Link href="#">WINTER — Skin Care (Dryness, Cracked Skin)</Link>
                                    </h3>
                                    <p className="description">
                                        Nivea Soft, Cetaphil Moisturizer, CeraVe Lotion, Barrier creams,
                                        Scent-free.
                                    </p>
                                </div>
                                <Link href="#" className="btn btn-white">
                                    Buy Now{" "}
                                </Link>
                                <div className="medicines-img">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/medicine-img-3.png"
                                        alt="medicines"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="shadow-1" />
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
            </section>
            {/* Medicines Section End */}
        </>

    )
}

export default MedicinesSection