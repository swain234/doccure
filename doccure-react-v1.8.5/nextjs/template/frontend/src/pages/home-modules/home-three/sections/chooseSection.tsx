import ImageWithBasePath from "@/components/image-with-base-path"
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const ChooseSection = () => {
 const containerRef = useRef<HTMLDivElement | null>(null);

 useEffect(() => {
  if (!containerRef.current) return;

  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {
    // INITIAL STATE (CLOSED)
    gsap.set(".img-1", { y: 0, rotation: 0 });
    gsap.set(".img-2", { scale: 1 });
    gsap.set(".img-3", { y: 0, rotation: 0 });

    const openTl = gsap.timeline({ paused: true });

    openTl
      // Top image opens
      .to(".img-1", {
        y: -80,
        rotation: 0,
        duration: 1,
        ease: "power3.out",
      })
      // Bottom image opens + ROTATION
      .to(
        ".img-3",
        {
          y: 80,
          rotation: 0, // 👈 smooth rotation
          duration: 1,
          ease: "power3.out",
        },
        "<"
      )
      // Small settle back for realism
      .to(
        ".img-3",
        {
          rotation: 0,
          duration:1,
          ease: "power2.out",
        }
      )
      // Middle compression
      .to(
        ".img-2",
        {
          duration:1,
          ease: "power3.out",
        },
        "<"
      );

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 65%",
      end: "bottom 35%",
      onEnter: () => openTl.restart(),     // 🔥 always replay
      onEnterBack: () => openTl.restart(), // 🔥 replay on scroll up
      onLeave: () => openTl.reverse(),     // close
      onLeaveBack: () => openTl.reverse(), // close
    });
  }, containerRef);

  return () => ctx.revert();
}, []);

  return (
    <>
  {/* Why Choose Section */}
  <section className="whychoose-section whychoose-section-three section" >
    <div className="container">
      <div
        className="section-header section-header-three text-center aos"
        data-aos="fade-up"
      >
        <div className="title">
          <i className="fa-solid fa-circle" />
          Why Choose Us
        </div>
        <h2 className="section-title"> Why Choose Our Dental Service? </h2>
        <p className="subtitle">
          Experience the difference that quality care, modern technology, and
          genuine compassion make.
        </p>
      </div>
      {/* start row */}
      <div className="row align-items-center">
        <div className="col-xl-3 left">
          <div className="choose-item-three">
            <h3 className="custom-title">Affordable Pricing</h3>
            <p>
              Transparent, competitive pricing with flexible payment plans to
              fit every budget.
            </p>
          </div>
          <div className="choose-item-three">
            <h3 className="custom-title">Hygiene &amp; Sterilization</h3>
            <p>
              Hospital-grade sterilization protocols and strict hygiene
              standards for your safety.
            </p>
          </div>
          <div className="choose-item-three">
            <h3 className="custom-title">Flexible Scheduling</h3>
            <p>
              Convenient appointment times, including evenings and weekends to
              your schedule.
            </p>
          </div>
        </div>
        <div className="col-xl-6">
          <div className="choose-img" ref={containerRef}>
            <ImageWithBasePath
              src="assets/img/about/choose-img-1.png"
              alt="choose-img"
              className="img-fluid img-1"
            />
            <ImageWithBasePath
              src="assets/img/about/choose-img-2.png"
              alt="choose-img"
              className="img-fluid img-2"
            />
            <ImageWithBasePath
              src="assets/img/about/choose-img-3.png"
              alt="choose-img"
              className="img-fluid img-3"
            />
            <ImageWithBasePath
              src="assets/img/bg/choose-bg-3.png"
              alt="choose-img"
              className="img-fluid img-4"
            />
          </div>
        </div>
        <div className="col-xl-3 right">
          <div className="choose-item-three">
            <h3 className="custom-title">Painless Treatments</h3>
            <p>
              Advanced anesthesia techniques and gentle procedures ensure pain
              free care.
            </p>
          </div>
          <div className="choose-item-three">
            <h3 className="custom-title">Certified Dentists</h3>
            <p>
              Our team of board-certified dentists brings decades of combined
              expertise.
            </p>
          </div>
          <div className="choose-item-three ">
            <h3 className="custom-title">Modern Equipments</h3>
            <p>
              State-of-the-art technology and equipment for precise, efficient
              care.
            </p>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/category/choose-bg-01.png"
      alt="choose-bg-1"
      className="img-fluid element-3"
    />
    <ImageWithBasePath
      src="assets/img/category/choose-bg-02.png"
      alt="choose-bg-2"
      className="img-fluid element-4"
    />
    <ImageWithBasePath
      src="assets/img/bg/choose-bg-1.png"
      alt="choose-bg-1"
      className="img-fluid element-1"
    />
    <ImageWithBasePath
      src="assets/img/bg/choose-bg-2.png"
      alt="choose-bg-2"
      className="img-fluid element-2"
    />
  </section>
  {/* /Why Choose Section */}
</>

  )
}

export default ChooseSection