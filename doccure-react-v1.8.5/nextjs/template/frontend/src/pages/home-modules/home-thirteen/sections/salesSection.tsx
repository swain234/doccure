import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link";
import { useEffect, useState } from "react";

const SalesSection = () => {

    const [days, setDays] = useState(8);
    const [hours, setHours] = useState(10);
    const [minutes, setMinutes] = useState(11);
    const [seconds, setSeconds] = useState(28);

    useEffect(() => {

        let totalSeconds =
            days * 24 * 60 * 60 +
            hours * 60 * 60 +
            minutes * 60 +
            seconds;

        const timer = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(timer);
                return;
            }

            totalSeconds -= 1;

            const d = Math.floor(totalSeconds / (24 * 60 * 60));
            const h = Math.floor((totalSeconds % (24 * 60 * 60)) / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;

            setDays(d);
            setHours(h);
            setMinutes(m);
            setSeconds(s);

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    return (
        <>
            {/* Sales Section Start */}
            <section className="sales-section-thirteen section">
                <div className="container">
                    <div
                        className="section-header section-header-thirteen wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <div className="sales-header">
                            <h2 className="section-title"> Flash Sales</h2>
                            <div className="timer-list coming-soon-item">

                                <div className="timer-cover d-none">
                                    <span className="days">{days}</span>
                                </div>

                                <span className="divider d-none">:</span>

                                <div className="timer-cover">
                                    <span className="hours">{hours}</span>
                                </div>

                                <span className="divider">:</span>

                                <div className="timer-cover">
                                    <span className="minutes">{minutes}</span>
                                </div>

                                <span className="divider">:</span>

                                <div className="timer-cover">
                                    <span className="seconds">{seconds}</span>
                                </div>

                            </div>

                            <span className="remaining-time text-dark">
                                Remains until end of the offer
                            </span>
                        </div>
                        <Link href="#" className="btn theme-12-btn">
                            View All
                            <i className="isax isax-arrow-right-1 ms-2" />{" "}
                        </Link>
                    </div>
                    {/* start row */}
                    <div className="row g-4 justify-content-center">
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="deals-item-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="delas-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/pills-img-1.png"
                                        alt="deals"
                                        className="img-fluid img-1"
                                    />
                                    <div className="delas-badge">
                                        <div className="delas-fav">
                                            <button className="favorite icon">
                                                <i className="isax isax-heart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-shopping-cart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-eye" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="deals-content">
                                    <div className="title">
                                        <h3 className="custom-title">
                                            <Link href="#">Colic Eye Drops</Link>
                                        </h3>
                                        <p className="description">Baby &amp; Kids</p>
                                    </div>
                                    <div className="price-item">
                                        <h4 className="count-price">
                                            $28<span>$33</span>
                                        </h4>
                                        <span className="count">15 ml</span>
                                    </div>
                                    <div className="progress">
                                        <div className="progress-bg">
                                            <div className="progress-bar" style={{ width: "65%" }} />
                                        </div>
                                        <span className="progress-count">100/150</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="deals-item-thirteen wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="delas-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/pills-img-2.png"
                                        alt="deals"
                                        className="img-fluid img-1"
                                    />
                                    <div className="delas-badge">
                                        <div className="delas-fav">
                                            <button className="favorite icon">
                                                <i className="isax isax-heart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-shopping-cart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-eye" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="deals-content">
                                    <div className="title">
                                        <h3 className="custom-title">
                                            <Link href="#">Zinc Sulphate Tablets</Link>
                                        </h3>
                                        <p className="description">Supplements</p>
                                    </div>
                                    <div className="price-item">
                                        <h4 className="count-price">
                                            $38<span>$53</span>
                                        </h4>
                                        <span className="count">15 tablets</span>
                                    </div>
                                    <div className="progress">
                                        <div className="progress-bg">
                                            <div className="progress-bar" style={{ width: "65%" }} />
                                        </div>
                                        <span className="progress-count">100/150</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="deals-item-thirteen wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="delas-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/pills-img-3.png"
                                        alt="deals"
                                        className="img-fluid img-1"
                                    />
                                    <div className="delas-badge">
                                        <div className="delas-fav">
                                            <button className="favorite icon">
                                                <i className="isax isax-heart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-shopping-cart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-eye" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="deals-content">
                                    <div className="title">
                                        <h3 className="custom-title">
                                            <Link href="#">Omeprazole 20mg</Link>
                                        </h3>
                                        <p className="description">Digestive</p>
                                    </div>
                                    <div className="price-item">
                                        <h4 className="count-price">
                                            $18<span>$23</span>
                                        </h4>
                                        <span className="count">15 tablets</span>
                                    </div>
                                    <div className="progress">
                                        <div className="progress-bg">
                                            <div className="progress-bar" style={{ width: "65%" }} />
                                        </div>
                                        <span className="progress-count">100/150</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 4 */}
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="deals-item-thirteen wow fadeInUp"
                                data-wow-duration="4s"
                            >
                                <div className="delas-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/doctors/pills-img-4.png"
                                        alt="deals"
                                        className="img-fluid img-1"
                                    />
                                    <div className="delas-badge">
                                        <div className="delas-fav">
                                            <button className="favorite icon">
                                                <i className="isax isax-heart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-shopping-cart" />
                                            </button>
                                            <button className="icon">
                                                <i className="isax isax-eye" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="deals-content">
                                    <div className="title">
                                        <h3 className="custom-title">
                                            <Link href="#">Telmisartan 40mg</Link>
                                        </h3>
                                        <p className="description">Heart &amp; BP</p>
                                    </div>
                                    <div className="price-item">
                                        <h4 className="count-price">
                                            $88<span>$93</span>
                                        </h4>
                                        <span className="count">15 tablets</span>
                                    </div>
                                    <div className="progress">
                                        <div className="progress-bg">
                                            <div className="progress-bar" style={{ width: "65%" }} />
                                        </div>
                                        <span className="progress-count">100/150</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
            </section>
            {/* Sales Section Start */}
        </>

    )
}

export default SalesSection