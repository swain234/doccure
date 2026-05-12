import ImageWithBasePath from "@/components/image-with-base-path"
import TeamSliderNine from "./teamSlider"

const TeamSection = () => {
    return (
        <>
            {/* Teams Section Start */}
            <section className="team-section-nine section">
                <div className="container">
                    <div
                        className="section-header section-header-nine text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <div className="title">
                            <span className="dot" />
                            OUR TEAM
                        </div>
                        <h2 className="section-title">
                            {" "}
                            Explore Team Of{" "}
                            <span className="text-primary text-decoration-underline">
                                Caregivers &amp; Nurses
                            </span>{" "}
                        </h2>
                        <ImageWithBasePath
                            src="assets/img/bg/header-icon-nine.png"
                            alt="header-icon"
                            className="img-fluid img-one d-none"
                        />
                    </div>
                </div>
                <TeamSliderNine />
                <ImageWithBasePath
                    src="assets/img/icons/team-icon-1.svg"
                    alt="icon"
                    className="img-fluid icon-one"
                />
            </section>
            {/* Teams Section End */}
        </>

    )
}

export default TeamSection