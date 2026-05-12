"use client";
import ImageWithBasePath from '@/components/image-with-base-path'
import Link from 'next/link';

const AboutSection = () => {

    const text = "About Doccure Eyecare";
    const chars = text.split("");
    const angle = 360 / chars.length;

  return (
    <>
    {/* AboutUs Section */}
    <section
        className="about-section-eight section wow fadeInUp"
        data-wow-duration="1s"
    >
        <div className="container">
        {/* start row */}
        <div className="row align-items-center">
            <div className="col-lg-6">
                <div className="about-img">
                    <ImageWithBasePath
                    src="assets/img/about/about-img-3.png"
                    alt="about-img"
                    className="img-fluid img-1"
                    />
                    <h4 className="rotate-text">
                    {" "}
                    <span className="text-gradient">12+</span> Years of Experience
                    </h4>
                    <button className="animate-button" data-text={text}>
                        <p className="button-text">
                        {chars.map((char, index) => (
                            <span
                            key={index}
                            style={
                                {
                                "--index": index,
                                "--angle": angle,
                                } as React.CSSProperties
                            }
                            >
                            {char}
                            </span>
                        ))}
                        </p>
                        <span className="button-circle" />
                    </button>
                </div>
            </div>
            <div className="col-lg-6 ps-lg-5">
                <div className="section-header section-header-eight">
                    <div className="section-sub-title">
                    <span className="dot" />
                    About Us
                    </div>
                    <h2 className="section-title">
                    Compassionate care to provide <br /> the quality{" "}
                    <span className="line"> eye care services.&nbsp; </span>
                    </h2>
                    <p className="para">
                    Our state-of-the-art facility is equipped with the latest
                    diagnostic and treatment technology, ensuring accurate diagnoses
                    and effective treatment plans.
                    </p>
                </div>
                <div className="row g-4">
                    <div className="col-lg-6">
                    <div className="about-item">
                        <h3 className="custom-title">Mission</h3>
                        <p>
                        To deliver advanced, compassionate eye care using innovative
                        technology, skilled specialists
                        </p>
                        <ImageWithBasePath
                        src="assets/img/service/about-icon-1.svg"
                        alt="about-icon-1"
                        className="img-fluid img-1"
                        />
                    </div>
                    </div>
                    <div className="col-lg-6">
                    <div className="about-item">
                        <h3 className="custom-title">Vision</h3>
                        <p>
                        To be a leading eye care center for world-class clinical
                        excellence, patient-focused care
                        </p>
                        <ImageWithBasePath
                        src="assets/img/service/about-icon-2.svg"
                        alt="about-icon-1"
                        className="img-fluid img-1"
                        />
                    </div>
                    </div>
                </div>
                <div className="view-all">
                    <Link href="#" className="btn btn-primary theme-8-btn">
                    <span className="icon">
                        <i className="isax isax-arrow-right-3" />
                    </span>
                    View All Services
                    </Link>
                </div>
            </div>
        </div>
        {/* end row */}
        </div>
    </section>
    {/* AboutUs Section */}
    </>

  )
}

export default AboutSection