import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const afterRef = useRef<HTMLDivElement | null>(null);

  const [active, setActive] = useState(false);

  // Store current percentage (IMPORTANT)
  const currentPercentRef = useRef(50);

  const scrollIt = (pageX: number) => {
    const wrapper = wrapperRef.current;
    const scroller = scrollerRef.current;
    const after = afterRef.current;
    if (!wrapper || !scroller || !after) return;

    const rect = wrapper.getBoundingClientRect();
    let relativeX = pageX - rect.left;

    relativeX = Math.max(0, Math.min(relativeX, wrapper.offsetWidth));

    const percent = (relativeX / wrapper.offsetWidth) * 100;

    // Save position
    currentPercentRef.current = percent;

    scroller.style.left = `${percent}%`;

    // Offset logic
    const offset = 4; // difference between handle & after image
    let afterPercent = percent + offset;
    afterPercent = Math.max(0, Math.min(afterPercent, 100));

    after.style.width = `${afterPercent}%`;
    after.style.overflow = "hidden";
  };

  // ✅ Initialize ONLY ONCE
  useEffect(() => {
    const scroller = scrollerRef.current;
    const after = afterRef.current;
    if (!scroller || !after) return;

    scroller.style.left = "50%";
    after.style.width = "54%";
    after.style.overflow = "hidden";
  }, []);

  // Drag listeners
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!active) return;
      scrollIt(e.pageX);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!active) return;
      const touch = e.touches[0];
      if (!touch) return;
      scrollIt(touch.pageX);
    };

    const deactivate = () => setActive(false);

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", deactivate);
    document.addEventListener("mouseleave", deactivate);

    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchend", deactivate);
    document.addEventListener("touchcancel", deactivate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", deactivate);
      document.removeEventListener("mouseleave", deactivate);

      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", deactivate);
      document.removeEventListener("touchcancel", deactivate);
    };
  }, [active]);

  return (
    <>
      {/* About Section */}
      <div className="about-section-two section bg-white">
        <div className="container">
          <div className="row">
            {/* LEFT: Image slider */}
            <div className="col-lg-6">
              <div className="about-img-three d-none d-lg-block">
                <div
                  className="wrapper"
                  ref={wrapperRef}
                  onMouseDown={() => setActive(true)}
                  onTouchStart={() => setActive(true)}
                >
                  {/* Before Image */}
                  <div className="before">
                    <ImageWithBasePath
                      className="content-image"
                      src="assets/img/about/slide-img-1.jpg"
                    />
                  </div>

                  {/* After Image */}
                  <div className="after" ref={afterRef}>
                    <ImageWithBasePath
                      className="content-image"
                      src="assets/img/about/slide-img-2.jpg"
                    />
                  </div>

                  {/* Scroller Handle */}
                  <div
                    className="scroller"
                    ref={scrollerRef}
                    onMouseDown={() => setActive(true)}
                    onTouchStart={() => setActive(true)}
                  >
                    <svg
                      className="scroller__thumb"
                      xmlns="http://www.w3.org/2000/svg"
                      width={100}
                      height={100}
                      viewBox="0 0 100 100"
                    >
                      <polygon
                        points="0 50 37 68 37 32 0 50"
                        style={{ fill: "#fff" }}
                      />
                      <polygon
                        points="100 50 64 32 64 68 100 50"
                        style={{ fill: "#fff" }}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Content */}
            <div className="col-lg-6">
              <div className="section-header aos" data-aos="fade-up">
                <h2 className="section-title mb-3">
                  Expert Care for Every Tooth,
                  <span className="text-primary d-block">
                    Restore Your Confidence
                  </span>
                </h2>
                <p>
                  From routine cleanings to advanced procedures, our expert team
                  is dedicated to helping achieve & maintain health throughout
                  your life.
                </p>
              </div>

              <div className="row g-0">
                <div className="col-lg-6">
                  <div className="about-item">
                    <div className="about-avatar">
                      <ImageWithBasePath
                        src="assets/img/icons/about-icon-one.svg"
                        alt="icon"
                        className="img-fluid"
                      />
                    </div>
                    <h3 className="custom-title">Best Medical Service</h3>
                    <p className="description">
                      Our expert team delivers trusted, compassionate
                    </p>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="about-item about-item-two">
                    <div className="about-avatar">
                      <ImageWithBasePath
                        src="assets/img/icons/about-icon-two.svg"
                        alt="icon"
                        className="img-fluid"
                      />
                    </div>
                    <h3 className="custom-title">Expert Medical Team</h3>
                    <p className="description">
                      Our expert team delivers trusted, compassionate
                    </p>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="about-item about-item-three">
                    <div className="about-avatar">
                      <ImageWithBasePath
                        src="assets/img/icons/about-icon-three.svg"
                        alt="icon"
                        className="img-fluid"
                      />
                    </div>
                    <h3 className="custom-title">24/7 Instant Support</h3>
                    <p className="description">
                      Our expert team delivers trusted, compassionate
                    </p>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="about-item about-item-four">
                    <div className="about-avatar">
                      <ImageWithBasePath
                        src="assets/img/icons/about-icon-four.svg"
                        alt="icon"
                        className="img-fluid"
                      />
                    </div>
                    <h3 className="custom-title">Virtual Consultation</h3>
                    <p className="description">
                      Our expert team delivers trusted, compassionate
                    </p>
                  </div>
                </div>
              </div>

              <div className="more-btn">
                <Link to="#" className="btn btn-primary theme-2-btn">
                  <span>
                    More About Us
                    <span className="icon">
                      <i className="isax isax-arrow-up-34" />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <ImageWithBasePath
          src="assets/img/about/element-dent-01.png"
          alt="element"
          className="img-fluid element"
        />
        <ImageWithBasePath
          src="assets/img/about/element-dent-02.png"
          alt="element"
          className="img-fluid element-1"
        />
        <ImageWithBasePath
          src="assets/img/icons/about-icon-4.svg"
          alt="element"
          className="img-fluid element-2 d-none d-xl-block"
        />
      </div>
    </>
  );
};

export default AboutSection;
