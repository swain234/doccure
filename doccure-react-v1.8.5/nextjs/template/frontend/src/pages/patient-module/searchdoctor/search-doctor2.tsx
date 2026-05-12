"use client";
import { useEffect, useState } from "react";
import StickyBox from "react-sticky-box";
import Doctors from "./doctors";

// Dynamically import the search filter component with SSR disabled
const SearchFilter = dynamic(
  () => import('./searchfilter'),
  { 
    ssr: false, 
    loading: () => <div className="text-center p-4">Loading search filters...</div> 
  }
);
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import Link from "next/link";
import dynamic from "next/dynamic";

const SearchDoctor2Component = () => {
  const [_minValue, setMinValue] = useState(10);
  const [_maxValue, setMaxValue] = useState(5000);

  useEffect(() => {
    const slider = document.getElementById("price-range");

    if (!slider) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMinValue(10);
    setMaxValue(10000);

    const handleSliderChange = (event: any) => {
      const [min, max] = event.target.value
        .split(",")
        .map((x: string) => parseInt(x, 10));
      setMinValue(min);
      setMaxValue(max);
    };

    slider.addEventListener("input", handleSliderChange);

    return () => {
      slider.removeEventListener("input", handleSliderChange);
    };
  }, []);

  // const HandleSliderChange = (event: any) => {
  //   const min = parseInt(event.target.value.split(",")[0]);
  //   const max = parseInt(event.target.value.split(",")[1]);

  //   setMinValue(min);
  //   setMaxValue(max);
  // };
  return (
    <div className="main-wrapper">
      {/* Breadcrumb */}
      <div className="breadcrumb-bar overflow-visible">
        <div className="container">
          <div className="row align-items-center inner-banner">
            <div className="col-md-12 col-12 text-center">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.home}>
                      <i className="isax isax-home-15" />
                    </Link>
                  </li>
                  <li className="breadcrumb-item">Doctor</li>
                  <li className="breadcrumb-item active">Doctor Grid</li>
                </ol>
                <h2 className="breadcrumb-title">Doctor Grid</h2>
              </nav>
            </div>
          </div>
          <div className="bg-primary-gradient rounded-pill doctors-search-box">
            <div className="search-box-one rounded-pill">
              <form>
                <div className="search-input search-line">
                  <i className="isax isax-hospital5 bficon" />
                  <div className=" mb-0">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search for Doctors, Hospitals, Clinics"
                    />
                  </div>
                </div>
                <div className="search-input search-map-line">
                  <i className="isax isax-location5" />
                  <div className=" mb-0">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Location"
                    />
                  </div>
                </div>
                <div className="doc-search-input">
                  <CommonDatePicker />
                </div>
                <div className="form-search-btn">
                  <button
                    className="btn btn-primary d-inline-flex align-items-center rounded-pill"
                    type="submit"
                  >
                    <i className="isax isax-search-normal-15 me-2" />
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg">
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-01.png"
            alt="img"
            className="breadcrumb-bg-01"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-02.png"
            alt="img"
            className="breadcrumb-bg-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-04"
          />
        </div>
      </div>
      {/* /Breadcrumb */}

      <div className="doctor-content content">
        <div className="container">
          <div className="row">
            <div className="col-xl-12 col-lg-12 map-view">
              <div className="row">
                <div className="col-lg-3  theiaStickySidebar">
                  <StickyBox offsetTop={20} offsetBottom={20}>
                    <SearchFilter />
                  </StickyBox>
                </div>

                <div className="col-lg-9">
                  <Doctors />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchDoctor2Component;
