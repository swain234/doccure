import ImageWithBasePath from "@/components/image-with-base-path";

const TestimonialsSection = () => {
  return (
    <>
      {/* Testimonials Section */}
      <section className="testimonial-section testimonial-section-three section">
        <div className="container">
          <div
            className="section-header section-header-three text-center aos"
            data-aos="fade-up"
          >
            <div className="title">
              <i className="fa-solid fa-circle" />
              Testimonials
            </div>
            <h2 className="section-title"> Feedback from Our Clients </h2>
            <p className="subtitle">
              Discover what our patients have to say about their dental
              experiences.
            </p>
          </div>
        </div>
        <div
          className="horizontal-slide slide-three d-flex"
          data-direction="left"
          data-speed="slow"
        >
          <div className="slide-list d-flex gap-4">
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      className="img-fluid img-1"
                      alt="patient1"
                      src="assets/img/patients/patient2.jpg"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Gregg Lewis</h3>
                    <p className="author-location">San Diego, CA</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Absolutely amazing with kids. She keeps my children calm and
                    comfortable during every visit. The office is bright, fun,
                    and welcoming, making dental care.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      className="img-fluid img-1"
                      alt="patient1"
                      src="assets/img/patients/patient1.jpg"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Sarah Mitchell</h3>
                    <p className="author-location">Austin, TX</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Incredible throughout my orthodontic treatment. She
                    explained everything clearly, made adjustments carefully,
                    and ensured comfort.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star text-light" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      className="img-fluid img-1"
                      alt="patient1"
                      src="assets/img/patients/patient3.jpg"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">
                      Jonathan Brooks
                    </h3>
                    <p className="author-location">Miami, FL</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Dr. Ross provided the best dental implant experience I’ve
                    ever had. From consultation to recovery, everything was
                    smooth. My new teeth look natural.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      className="img-fluid img-1"
                      alt="patient1"
                      src="assets/img/patients/patient4.jpg"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Lauren Parker</h3>
                    <p className="author-location">Seattle, WA</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Dr. Kim completely transformed my smile with veneers. His
                    attention to detail is unmatched. I love the natural results
                    and receive constant compliments.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star text-light" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="horizontal-slide slide-three d-flex"
          data-direction="right"
          data-speed="slow"
          data-animated="true"
        >
          <div className="slide-list d-flex gap-4">
            {/* testimonial-Item1 */}
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient6.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Lauren Parker</h3>
                    <p className="author-location">Seattle, WA</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Dr. Kim completely transformed my smile with veneers. His
                    attention to detail is unmatched. I love the natural results
                    and receive constant compliments.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            {/* testimonial-Item2 */}
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient11.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Michael Adams</h3>
                    <p className="author-location">Chicago, IL</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Very gentle and reassuring during my wisdom tooth
                    extraction. The procedure was quick, recovery was easy, and
                    her staff was amazing so wonderful job your team.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            {/* testimonial-Item3 */}
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient7.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Andrew Cooper</h3>
                    <p className="author-location">Nashville, TN</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Aligner treatment exceeded my expectations. He created a
                    personalized plan that worked perfectly for me. The results
                    are incredible so wonderful job your team.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            {/* testimonial-Item4 */}
            <div className="services-slide">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient4.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Lauren Parker</h3>
                    <p className="author-location">Seattle, WA</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Dr. Kim completely transformed my smile with veneers. His
                    attention to detail is unmatched. I love the natural results
                    and receive constant compliments.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star text-light" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide" aria-hidden="true">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient6.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Lauren Parker</h3>
                    <p className="author-location">Seattle, WA</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Dr. Kim completely transformed my smile with veneers. His
                    attention to detail is unmatched. I love the natural results
                    and receive constant compliments.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide" aria-hidden="true">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient11.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Michael Adams</h3>
                    <p className="author-location">Chicago, IL</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Very gentle and reassuring during my wisdom tooth
                    extraction. The procedure was quick, recovery was easy, and
                    her staff was amazing so wonderful job your team.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide" aria-hidden="true">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient7.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Andrew Cooper</h3>
                    <p className="author-location">Nashville, TN</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Aligner treatment exceeded my expectations. He created a
                    personalized plan that worked perfectly for me. The results
                    are incredible so wonderful job your team.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            <div className="services-slide" aria-hidden="true">
              <div className="testimonial-item-three">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient4.jpg"
                      alt="patient1"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="author">
                    <h3 className="custom-title author-name">Lauren Parker</h3>
                    <p className="author-location">Seattle, WA</p>
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>
                    Dr. Kim completely transformed my smile with veneers. His
                    attention to detail is unmatched. I love the natural results
                    and receive constant compliments.
                  </p>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star text-light" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ImageWithBasePath
          src="assets/img/icons/service-element-1.svg"
          alt="service-element-1"
          className="img-fluid element-1"
        />
      </section>
      {/* Testimonials Section */}
    </>
  );
};

export default TestimonialsSection;
