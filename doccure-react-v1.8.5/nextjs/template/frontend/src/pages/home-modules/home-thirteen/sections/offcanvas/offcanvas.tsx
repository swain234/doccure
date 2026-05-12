"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const HeaderOffcanvas = () => {

    return (
        <>
            {/* start offcanvas */}
            <div
                className="offcanvas offcanvas-top pharmacy_menu"
                tabIndex={-1}
                id="pharmacy_menu"
            >
                <div className="offcanvas-body">
                    <div className="row g-0">
                        <div className="col-md-6 d-flex">
                            <div className="menu-content flex-fill">
                                <div className="menu-wrap">
                                    <ul>
                                        <li>
                                            <Link href={all_routes.home13}>
                                                <span>01</span>Home
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.pharmacyDetails}>
                                                <span>02</span>Pharmacy Details
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.pharmacySearch}>
                                                <span>03</span>Pharmacy Search
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.productAll}>
                                                <span>04</span>Products
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.productDescription}>
                                                <span>05</span>Product Description
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.cart}>
                                                <span>06</span>Cart
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.productCheckout}>
                                                <span>07</span>Checkout
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.pharmacyRegister}>
                                                <span>08</span>Registration
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="supplement-content flex-fill">
                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="offcanvas"
                                    aria-label="Close"
                                >
                                    <i className="isax isax-close-circle" />
                                </button>
                                <h2>
                                    Essentials Nutrition &amp; Supplements from all over the suppliers
                                    around the World
                                </h2>
                                <ImageWithBasePath
                                    src="assets/img/home/pharmacy.png"
                                    alt="pharmacy"
                                    className="img-fluid"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default HeaderOffcanvas