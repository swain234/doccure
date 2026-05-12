"use client";
import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const CounterSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Intersection Observer (TypeScript safe)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.2 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      observer.disconnect();
    };
  }, []);
  return (
    <>
      {/* Counter Section */}
      <section className="counter-section-four section" ref={sectionRef}>
        <div className="container">
          <div className="section-header section-header-four text-center">
            <h2 className="section-title">
              Where Heart Health Meets <span>Advanced Care</span>
            </h2>
          </div>
          <div className="row g-4">
            {/* Counter Item */}
            <div className="col-xl-3 col-sm-6 d-flex">
              <div className="counter-item-four flex-fill">
                <h3>
                  {isVisible ? (
                    <CountUp end={5000} duration={3} separator="," />
                  ) : '0'}+
                </h3>
                <p className="sub-title">Happy Little Patients</p>
              </div>
            </div>
            {/* Counter Item End */}
            {/* Counter Item */}
            <div className="col-xl-3 col-sm-6 d-flex">
              <div className="counter-item-four flex-fill">
                <h3>
                  {isVisible ? (
                    <CountUp end={10} duration={3} />
                  ) : '0'}+
                </h3>
                <p className="sub-title">Years of Experience</p>
              </div>
            </div>
            {/* Counter Item End */}
            {/* Counter Item */}
            <div className="col-xl-3 col-sm-6 d-flex">
              <div className="counter-item-four flex-fill">
                <h3>
                  {isVisible ? (
                    <CountUp end={98} duration={3} />
                  ) : '0'}%
                </h3>
                <p className="sub-title">Parent Satisfaction</p>
              </div>
            </div>
            {/* Counter Item End */}
            {/* Counter Item */}
            <div className="col-xl-3 col-sm-6 d-flex">
              <div className="counter-item-four flex-fill">
                <h3>
                  {isVisible ? (
                    <CountUp end={300} duration={3} separator="," />
                  ) : '0'}+
                </h3>
                <p className="sub-title">Certified Specialists</p>
              </div>
            </div>
            {/* Counter Item End */}
          </div>
        </div>
      </section>
      {/* Counter Section End */}
    </>
  );
};

export default CounterSection;
