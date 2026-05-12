import ImageWithBasePath from "@/components/image-with-base-path"
import TeamSliderTwelve from "./teamSlider"

const TeamSection = () => {
    return (
        <>
            {/* Teams Section Start */}
            <section className="team-section-twelve section pt-0">
                <div className="container">
                    <div
                        className="section-header section-header-twelve text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title">
                            {" "}
                            Meet Our <span className="text-primary">Experts Team</span>{" "}
                        </h2>
                        <p className="description">
                            Get to know the skilled professionals who bring experience,
                            dedication, and compassionate care.
                        </p>
                    </div>
                </div>
                <TeamSliderTwelve />
                <ImageWithBasePath
                    src="assets/img/icons/works-img.png"
                    alt="icon"
                    className="img-fluid team-icon-1"
                />
            </section>
            {/* Teams Section End */}
        </>

    )
}

export default TeamSection