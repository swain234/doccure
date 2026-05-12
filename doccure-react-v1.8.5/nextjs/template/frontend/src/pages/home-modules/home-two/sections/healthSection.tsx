import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ImageWithBasePath from "../../../../components/image-with-base-path";

const HealthSection: React.FC = () => {
  const interactionAreaRef = useRef<HTMLDivElement | null>(null);
  const trailImagesRef = useRef<HTMLDivElement[]>([]);
  const mouseStopTimer = useRef<number | null>(null); // fixed for browser
  const HIDE_DELAY = 400;

  useEffect(() => {
    const trailImages = trailImagesRef.current;
    const interactionArea = interactionAreaRef.current;

    if (!interactionArea || trailImages.length === 0) return;

    const hideTrail = () => {
      gsap.to(trailImages, { opacity: 0, duration: 0.5, stagger: 0.05 });
    };

    const showTrail = () => {
      gsap.to(trailImages, { opacity: 1, duration: 0.1 });
    };

    const handleMouseMove = (e: MouseEvent) => {
  if (mouseStopTimer.current) clearTimeout(mouseStopTimer.current);
  showTrail();

  trailImages.forEach((img, i) => {
    const rect = img.getBoundingClientRect();

    gsap.to(img, {
      x: e.clientX - rect.width / 2,
      y: e.clientY - rect.height / 2,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
      delay: i * 0.08, // stagger effect
    });
  });

      mouseStopTimer.current = window.setTimeout(hideTrail, HIDE_DELAY);
    };

    interactionArea.addEventListener("mousemove", handleMouseMove);
    interactionArea.addEventListener("mouseleave", hideTrail);
    interactionArea.addEventListener("mouseenter", showTrail);

    hideTrail(); // initial hide

    return () => {
      interactionArea.removeEventListener("mousemove", handleMouseMove);
      interactionArea.removeEventListener("mouseleave", hideTrail);
      interactionArea.removeEventListener("mouseenter", showTrail);
      if (mouseStopTimer.current) clearTimeout(mouseStopTimer.current);
    };
  }, []);

  // Trail images
  const trailImages = ["health-03.jpg", "health-04.jpg", "health-05.jpg"];
  // Avatar images
  const avatarImages = ["patient24.jpg", "patient25.jpg", "patient26.jpg", "patient27.jpg"];

  return (
    <>
      {/* Health Section */}
      <section className="section health-section trail-content" ref={interactionAreaRef}>
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              {trailImages.map((src, idx) => (
                <div
                  key={idx}
                  className="content-img"
                  ref={(el) => {
                    if (el) trailImagesRef.current[idx] = el;
                  }}
                >
                  <div className="content-img-single">
                    <ImageWithBasePath
                      src={`assets/img/about/${src}`}
                      className="img-fluid"
                      alt="health"
                    />
                  </div>
                </div>
              ))}

              <div className="health-content">
                <h2>
                  <span className="health-img">
                    <ImageWithBasePath
                      src="assets/img/about/health-01.jpg"
                      alt="health"
                      className="img-fluid"
                    />
                  </span>{" "}
                  From common illnesses to chronic disease management, we deliver{" "}
                  <span className="avatar-list-stacked avatar-group-lg">
                    {avatarImages.map((src, idx) => (
                      <span className="avatar" key={idx}>
                        <ImageWithBasePath
                          src={`assets/img/patients/${src}`}
                          alt="patient"
                          className="img-fluid rounded-circle"
                        />
                      </span>
                    ))}
                  </span>{" "}
                  personalized care designed to improve your long-term health.{" "}
                  <span className="health-img">
                    <ImageWithBasePath
                      src="assets/img/about/health-02.jpg"
                      alt="health"
                      className="img-fluid"
                    />
                  </span>
                </h2>
              </div>
            </div>
          </div>
        </div>

        <ImageWithBasePath
          src="assets/img/bg/doctor-bg-01.png"
          alt="bg"
          className="img-fluid health-bg-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-05.png"
          alt="bg"
          className="img-fluid health-bg-02"
        />
      </section>
      {/* Health Section End */}
    </>
  );
};

export default HealthSection;
