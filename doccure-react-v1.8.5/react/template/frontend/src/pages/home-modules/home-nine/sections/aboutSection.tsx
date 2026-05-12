import ImageWithBasePath from "@/components/image-with-base-path"
import CompanySliderNine from "./companySlider"
import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { LightboxSlide } from "../../../../components/common-lightbox/Lightbox";
import Lightbox from "../../../../components/common-lightbox/Lightbox";

const AboutSection = () => {

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Slides can be images or videos
    const slides: LightboxSlide[] = [
        {
            type: "video",
            src: "https://www.youtube.com/embed/MyQxnFgPgQU",
            alt: "About Video",
        },
        {
            type: "image",
            src: "assets/img/about/about.png",
            alt: "About Image",
        },
    ];

    useEffect(() => {
        const buttons = document.querySelectorAll<HTMLButtonElement>(".animate-button");

        buttons.forEach((btn) => {
            const text = btn.getAttribute("data-text") ?? "";
            const container = btn.querySelector<HTMLElement>(".button-text");

            if (!container) return;

            container.innerHTML = "";

            const chars = text.split("");
            const total = chars.length;
            const angle = 360 / total;

            chars.forEach((char, i) => {
                const span = document.createElement("span");
                span.textContent = char;

                span.style.setProperty("--index", `${i}`);
                span.style.setProperty("--angle", `${angle}`);

                container.appendChild(span);
            });
        });
    }, []);


    return (
        <>
            {/* About Section Start*/}
            <section className="about-section-nine section">
                <div className="about-nine">
                    <div className="container">
                        {/* start row */}
                        <div className="row align-items-center">
                            <div
                                className="col-xl-5 col-lg-6 wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="about-img-nine d-none d-lg-block">
                                    <ImageWithBasePath
                                        src="assets/img/about/about-img-4.png"
                                        alt="about-img"
                                        className="img-fluid img-1"
                                    />
                                    <Link
                                        to="#"
                                        data-fancybox=""
                                    >
                                        <button
                                            className="animate-button"
                                            data-text="Play Video Play Video "
                                            onClick={() => {
                                                setCurrentIndex(0); // start with the video
                                                setLightboxOpen(true);
                                            }}
                                        >
                                            <p className="button-text"></p>

                                            <span className="button-circle">
                                                <i className="isax isax-play"></i>
                                            </span>
                                        </button>


                                    </Link>
                                </div>
                            </div>
                            <div className="col-xl-7 col-lg-6">
                                <div
                                    className="about-content-nine wow fadeInUp"
                                    data-wow-duration="2s"
                                >
                                    <div className="section-header section-header-nine">
                                        <div className="title">
                                            <span className="dot" />
                                            ABOUT US
                                        </div>
                                        <h2 className="section-title">
                                            {" "}
                                            We provide hospital grade care in the{" "}
                                            <span className="text-primary text-decoration-underline">
                                                comfort of your home
                                            </span>{" "}
                                        </h2>
                                        <p className="paragraph">
                                            Our mission is to make healthcare more accessible by offering
                                            reliable medical support, post-operative recovery, chronic
                                            condition management, and daily assistance.
                                        </p>
                                    </div>
                                    {/* start row */}
                                    <div className="row g-4">
                                        <div className="col-lg-6 d-flex">
                                            <div className="about-item-nine flex-fill">
                                                <h3 className="custom-title">
                                                    Verified Caregiver &amp; Nurses
                                                </h3>
                                                <p>
                                                    All staff are professionally trained, background-verified.
                                                </p>
                                                <ImageWithBasePath
                                                    src="assets/img/bg/about-img-one.png"
                                                    alt="about-img"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 d-flex">
                                            <div className="about-item-nine flex-fill">
                                                <h3 className="custom-title">Personalized Care Plans</h3>
                                                <p>
                                                    Every care plan is tailored to medical conditions,
                                                    recovery needs.
                                                </p>
                                                <ImageWithBasePath
                                                    src="assets/img/bg/about-img-one.png"
                                                    alt="about-img"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 d-flex">
                                            <div className="about-item-nine flex-fill">
                                                <h3 className="custom-title">Patient First Approach</h3>
                                                <p>
                                                    We combine professional healthcare with emotional support,
                                                    treating every patient.
                                                </p>
                                                <ImageWithBasePath
                                                    src="assets/img/bg/about-img-one.png"
                                                    alt="about-img"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 d-flex">
                                            <div className="about-item-nine flex-fill">
                                                <h3 className="custom-title">Comfort &amp; Dignity</h3>
                                                <p>
                                                    Our services focus on enabling patients to live
                                                    comfortably at home.
                                                </p>
                                                <ImageWithBasePath
                                                    src="assets/img/bg/about-img-one.png"
                                                    alt="about-img"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    {/* end row */}
                                </div>
                            </div>
                        </div>
                        {/* end row */}
                    </div>
                    <ImageWithBasePath
                        src="assets/img/icons/about-element-1.png"
                        alt="element"
                        className="img-fluid element-one"
                    />
                </div>
                <CompanySliderNine />
                <ImageWithBasePath
                    src="assets/img/about/about-element-1.png"
                    alt="element"
                    className="img-fluid element-two"
                />
            </section>
            {/* About Section End */}
            {/* Lightbox */}
            <Lightbox
                images={slides}
                currentIndex={currentIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                onNavigate={(index) => setCurrentIndex(index)}
            />
        </>
  );
};

export default AboutSection;
