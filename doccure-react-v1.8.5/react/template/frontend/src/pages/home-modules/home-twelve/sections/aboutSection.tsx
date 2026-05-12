import ImageWithBasePath from "@/components/image-with-base-path"
import { useEffect, useState } from "react";
import { Link } from "react-router"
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
                span.style.setProperty("--index", i.toString());
                span.style.setProperty("--angle", angle.toString());
                container.appendChild(span);
            });
        });
    }, []);

    return (
        <>
            {/* About Section Start */}
            <section className="about-section-twelve section">
                <div className="container">
                    {/* strat row */}
                    <div className="row align-items-center">
                        <div className="col-xl-6 col-lg-12">
                            <div
                                className="about-img-twelve d-flex wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <ImageWithBasePath
                                    src="assets/img/about/about-img-one.jpg"
                                    alt="about-img"
                                    className="img-fluid img-one"
                                />
                                <ImageWithBasePath
                                    src="assets/img/about/about-img-two.jpg"
                                    alt="about-img"
                                    className="img-fluid img-two"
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
                                        <p className="button-text" />
                                        <span className="button-circle">
                                            <i className="isax isax-play" />
                                        </span>
                                    </button>
                                </Link>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-12">
                            <div
                                className="about-content-tweleve wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="section-header section-header-twelve">
                                    <h2 className="section-title">
                                        {" "}
                                        We Bring Healthcare Closer to you with{" "}
                                        <span className="text-primary">
                                            Professionalism &amp; Care.
                                        </span>
                                    </h2>
                                </div>
                                {/* start row */}
                                <div className="row g-4">
                                    <div className="col-lg-6 col-sm-6 d-flex">
                                        <div className="about-item-twelve flex-fill">
                                            <div className="about-icon">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/about-twelve-1.svg"
                                                    alt="icon"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                            <h3 className="custom-title">Quick Reporting</h3>
                                            <p className="mb-0">
                                                We follow strict ISO certified protocols to ensure safe.
                                            </p>
                                            <ImageWithBasePath
                                                src="assets/img/icons/about-twelve-5.png"
                                                alt="about-img"
                                                className="img-fluid img-two"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-sm-6 d-flex">
                                        <div className="about-item-twelve flex-fill">
                                            <div className="about-icon">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/about-twelve-2.svg"
                                                    alt="icon"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                            <h3 className="custom-title">Affordable Pricing</h3>
                                            <p className="mb-0">
                                                We offer transparent pricing with no hidden charges,
                                                ensuring complete
                                            </p>
                                            <ImageWithBasePath
                                                src="assets/img/icons/about-twelve-5.png"
                                                alt="about-img"
                                                className="img-fluid img-two"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-sm-6 d-flex">
                                        <div className="about-item-twelve flex-fill">
                                            <div className="about-icon">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/about-twelve-3.svg"
                                                    alt="icon"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                            <h3 className="custom-title">Advanced Technology</h3>
                                            <p className="mb-0">
                                                Get fast, accurate reports delivered digitally, ensuring
                                                timely insights
                                            </p>
                                            <ImageWithBasePath
                                                src="assets/img/icons/about-twelve-5.png"
                                                alt="about-img"
                                                className="img-fluid img-two"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-sm-6 d-flex">
                                        <div className="about-item-twelve flex-fill">
                                            <div className="about-icon">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/about-twelve-4.svg"
                                                    alt="icon"
                                                    className="img-fluid img-one"
                                                />
                                            </div>
                                            <h3 className="custom-title">Home Collection</h3>
                                            <p className="mb-0">
                                                Our trained professionals collect samples from your home.
                                            </p>
                                            <ImageWithBasePath
                                                src="assets/img/icons/about-twelve-5.png"
                                                alt="about-img"
                                                className="img-fluid img-two"
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* end row */}
                            </div>
                        </div>
                    </div>
                    {/* strat row */}
                </div>
                <ImageWithBasePath
                    src="assets/img/bg/about-shadow-img.png"
                    alt="shadow"
                    className="img-fluid about-shadow-img"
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

    )
}

export default AboutSection