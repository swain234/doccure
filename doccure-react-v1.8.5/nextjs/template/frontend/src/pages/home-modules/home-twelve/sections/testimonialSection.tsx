import ImageWithBasePath from "@/components/image-with-base-path"
import TestimonialSliderTwelve from "./testimonialSlider"

const TestimonialSection = () => {
    return (
        <>
            {/* Testimonials Section Start */}
            <section className="testimonial-section-twelve section">
                <TestimonialSliderTwelve />

                <ImageWithBasePath
                    src="assets/img/icons/testimonial-icon-1.svg"
                    alt="icon"
                    className="img-fluid testimonial-icon-1"
                />
                <ImageWithBasePath
                    src="assets/img/icons/testimonial-icon-1.svg"
                    alt="icon"
                    className="img-fluid testimonial-icon-2"
                />
                <ImageWithBasePath
                    src="assets/img/bg/testimonial-bg-12.png"
                    alt="icon"
                    className="img-fluid testimonial-icon-3"
                />
            </section>
            {/* Testimonials Section Edn */}
        </>

    )
}

export default TestimonialSection