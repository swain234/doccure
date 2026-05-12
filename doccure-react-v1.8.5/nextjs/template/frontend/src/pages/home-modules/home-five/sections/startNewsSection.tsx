import Lightbox, {
  type LightboxSlide,
} from "@/components/common-lightbox/Lightbox";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import { useEffect, useState } from "react";


const StartNewsSection = () => {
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
    const buttons =
      document.querySelectorAll<HTMLButtonElement>(".animate-button");

    buttons.forEach((btn) => {
      const text = btn.getAttribute("data-text") ?? "";
      const container = btn.querySelector<HTMLParagraphElement>(".button-text");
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
  }, []); // run once after mount
  return (
    <>
      {/* Start News Section */}
      <section className="news-section-five section">
        <div className="container">
          <div className="section-header section-header-five text-center">
            <div className="section-sub-title">
              {" "}
              <ImageWithBasePath
                src="assets/img/icons/title-icon1.svg"
                alt="icon"
                className="img-fluid img-1"
              />
              LATEST NEWS
            </div>
            <h2 className="section-title">Latest Trends &amp; Insights</h2>
          </div>
          <div className="row news-grid-row justify-content-center g-4">
            <div className="col-md-6 col-lg-4 col-sm-12">
              {/* Blog Post */}
              <div className="news-item-five">
                <div className="news-image">
                  <Link href="#">
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-38.jpg"
                      alt="Post Image"
                    />
                  </Link>
                  <Link href="#" className="badge bg-primary">
                    Hearing Health
                  </Link>
                </div>
                <div className="news-details">
                  <div className="news-content">
                    <h3 className="custom-title line-clamp-2">
                      <Link href="#">
                        Dental Myths vs Facts: What You Need to Know
                      </Link>
                    </h3>
                    <p className="description">
                      Learn the early symptoms of ear, nose, and throat issues
                      that require timely medical attention.
                    </p>
                  </div>
                  <div className="news-footer">
                    <div className="author">
                      <Link
                        href={all_routes.doctorProfile1}
                        className="author-name"
                      >
                        <ImageWithBasePath
                          src="assets/img/patients/patient14.jpg"
                          alt="Post Author"
                          className="author-img"
                        />
                        <span>Dr. Ruby Perrin</span>
                      </Link>
                    </div>
                    <Link href="#" className="btn btn-secondary">
                      <i className="isax isax-arrow-right-1" />
                    </Link>
                  </div>
                </div>
              </div>
              {/* /Blog Post */}
            </div>
            <div className="col-md-6 col-lg-4 col-sm-12">
              {/* Blog Post */}
              <div className="news-item-five">
                <div className="news-image">
                  <Link href="#">
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-39.jpg"
                      alt="Post Image"
                    />
                  </Link>
                  <Link href="#" className="badge bg-primary">
                    Allergy Care
                  </Link>
                </div>
                <div className="news-details">
                  <div className="news-content">
                    <h3 className="custom-title line-clamp-2">
                      <Link href="#">
                        How Seasonal Allergies Can Affect Your Nose, Sinuses
                      </Link>
                    </h3>
                    <p className="description">
                      A simple guide to understanding seasonal allergies and
                      effective ways to manage them.
                    </p>
                  </div>
                  <div className="news-footer">
                    <div className="author">
                      <Link
                        href={all_routes.doctorProfile1}
                        className="author-name"
                      >
                        <ImageWithBasePath
                          src="assets/img/patients/patient1.jpg"
                          alt="Post Author"
                          className="author-img"
                        />
                        <span>Daniel Scott</span>
                      </Link>
                    </div>
                    <Link href="#" className="btn btn-secondary">
                      <i className="isax isax-arrow-right-1" />
                    </Link>
                  </div>
                </div>
              </div>
              {/* /Blog Post */}
            </div>
            <div className="col-md-6 col-lg-4 col-sm-12">
              {/* Blog Post */}
              <div className="news-item-five">
                <div className="news-image">
                  <Link href="#">
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-40.jpg"
                      alt="Post Image"
                    />
                  </Link>
                  <Link href="#" className="badge bg-primary">
                    Advanced Treatments
                  </Link>
                </div>
                <div className="news-details">
                  <div className="news-content">
                    <h3 className="custom-title line-clamp-2">
                      <Link href="#">
                        Reasons Your Child Frequently Gets Ear Infections
                      </Link>
                    </h3>
                    <p className="description">
                      Learn the early symptoms of ear, nose, and throat issues
                      that require timely medical attention.
                    </p>
                  </div>
                  <div className="news-footer">
                    <div className="author">
                      <Link
                        href={all_routes.doctorProfile1}
                        className="author-name"
                      >
                        <ImageWithBasePath
                          src="assets/img/patients/patient2.jpg"
                          alt="Post Author"
                          className="author-img"
                        />
                        <span>Jacob Allen</span>
                      </Link>
                    </div>
                    <Link href="#" className="btn btn-secondary">
                      <i className="isax isax-arrow-right-1" />
                    </Link>
                  </div>
                </div>
              </div>
              {/* /Blog Post */}
            </div>
          </div>
        </div>
      </section>
      {/* Start News Section */}
      {/* Start News Section */}
      <section className="section video-section-five pt-0">
        <div className="container">
          <div className="play-vid-content">
            <h2 className="title">
              Precision ENT Care Powered by <br /> Modern Technology.
            </h2>
            <Link
              data-fancybox=""
              href="#"
              className="btn btn-secondary"
              onClick={() => {
                setCurrentIndex(0); // start with the video
                setLightboxOpen(true);
              }}
              data-text="Play Video · Play Video ·"
            >
              <i className="isax isax-play" />
              Play Video
            </Link>
          </div>
        </div>
      </section>
      {/* Start News Section */}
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

export default StartNewsSection;
