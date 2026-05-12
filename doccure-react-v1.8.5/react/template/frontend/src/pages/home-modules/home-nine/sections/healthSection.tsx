import { useEffect, useRef } from "react";
import gsap from "gsap";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const HealthSection = () => {
  const trailRef = useRef<HTMLDivElement>(null); // to access .content-img elements
  const interactionRef = useRef<HTMLDivElement>(null); // to access .trail-content
  const mouseStopTimer = useRef<NodeJS.Timeout | null>(null);
  const HIDE_DELAY = 400;

  useEffect(() => {
    if (!trailRef.current || !interactionRef.current) return;

    const trailImages = trailRef.current.querySelectorAll<HTMLElement>('.content-img');
    const interactionArea = interactionRef.current;

    const hideTrail = () => {
      gsap.to(trailImages, { opacity: 0, duration: 0.5, stagger: 0.05 });
    };

    const showTrail = () => {
      gsap.to(trailImages, { opacity: 1, duration: 0.1 });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (mouseStopTimer.current) clearTimeout(mouseStopTimer.current);

      showTrail();

      gsap.to(trailImages, {
        x: e.clientX,
        y: e.clientY,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        overwrite: "auto",
      });

      mouseStopTimer.current = setTimeout(hideTrail, HIDE_DELAY);
    };

    interactionArea.addEventListener('mousemove', handleMouseMove);
    interactionArea.addEventListener('mouseleave', hideTrail);
    interactionArea.addEventListener('mouseenter', showTrail);

    hideTrail(); // hide on initial load

    return () => {
      interactionArea.removeEventListener('mousemove', handleMouseMove);
      interactionArea.removeEventListener('mouseleave', hideTrail);
      interactionArea.removeEventListener('mouseenter', showTrail);
    };
  }, []);

  return (
    <section className="section health-section health-nine trail-content" ref={interactionRef}>
      <div className="container" ref={trailRef}>
        <div className="title">Caring Hands, Healing at Home.</div>
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="content-img">
              <div className="content-img-single">
                <ImageWithBasePath src="assets/img/about/health-03.jpg" className="img-fluid" alt="health" />
              </div>
            </div>
            <div className="content-img">
              <div className="content-img-single">
                <ImageWithBasePath src="assets/img/about/health-04.jpg" className="img-fluid" alt="health" />
              </div>
            </div>
            <div className="content-img">
              <div className="content-img-single">
                <ImageWithBasePath src="assets/img/about/health-05.jpg" className="img-fluid" alt="health" />
              </div>
            </div>
            <div className="health-content">
              <h2>
                Professional healthcare, nursing, and elder care services delivered to your doorstep safe, compassionate, and personalized.
              </h2>
            </div>
          </div>
        </div>

        <div className="text-center view-all">
          <div className="support-item-list">
            <div className="support-item-icon">
              <i className="isax isax-call"></i>
            </div>
            <div className="support-item-content">
              <span className="support-title">Call Us</span>
              <Link to="callto:" className="link">+1 24565 89856</Link>
            </div>
          </div>
        </div>
      </div>

      <ImageWithBasePath src="assets/img/icons/health-img.svg" alt="health" className="img-fluid health-img-one" />
    </section>
  );
};

export default HealthSection;
