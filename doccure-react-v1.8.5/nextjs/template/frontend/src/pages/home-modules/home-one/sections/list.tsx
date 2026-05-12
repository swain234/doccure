"use client";
import { all_routes } from "../../../../routes/all_routes"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import Link from "next/link"

const List = () => {
  return (
<>
  {/* List */}
  <div className="list-section">
    <div className="container">
      <div className="list-card card mb-0 overflow-hidden">
        <div className="card-body">
          <div className="list-wraps">
            <h6>
              <Link
                href={all_routes.booking}
                className="list-item wow slideInDown"
                data-wow-duration="1s"
              >
                <div className="list-icon bg-secondary">
                  <ImageWithBasePath src="assets/img/icons/list-icon-01.svg" alt="img" />
                </div>
                Book Appointment
              </Link>
            </h6>
            <h6>
              <Link
                href={all_routes.doctorsGrid}
                className="list-item wow slideInDown"
                data-wow-duration="1.5s"
              >
                <div className="list-icon bg-primary">
                  <ImageWithBasePath src="assets/img/icons/list-icon-02.svg" alt="img" />
                </div>
                Talk to Doctors
              </Link>
            </h6>
            <h6>
              <Link
                href={all_routes.hospitals}
                className="list-item wow slideInDown"
                data-wow-duration="2s"
              >
                <div className="list-icon bg-pink">
                  <ImageWithBasePath src="assets/img/icons/list-icon-03.svg" alt="img" />
                </div>
                Hospitals &amp; Clinics
              </Link>
            </h6>
            <h6>
              <Link
                href={all_routes.home3}
                className="list-item wow slideInDown"
                data-wow-duration="2.5s"
              >
                <div className="list-icon bg-cyan">
                  <ImageWithBasePath src="assets/img/icons/list-icon-04.svg" alt="img" />
                </div>
                Healthcare
              </Link>
            </h6>
            <h6>
              <Link
                href={all_routes.home13}
                className="list-item wow slideInDown"
                data-wow-duration="3s"
              >
                <div className="list-icon bg-purple">
                  <ImageWithBasePath src="assets/img/icons/list-icon-05.svg" alt="img" />
                </div>
                Medicine &amp; Supplies
              </Link>
            </h6>
            <h6>
              <Link
                href={all_routes.home12}
                className="list-item wow slideInDown"
                data-wow-duration="3.5s"
              >
                <div className="list-icon bg-orange">
                  <ImageWithBasePath src="assets/img/icons/list-icon-06.svg" alt="img" />
                </div>
                Lab Testing
              </Link>
            </h6>
            <h6>
              <Link
                href={all_routes.home13}
                className="list-item wow slideInDown"
                data-wow-duration="4s"
              >
                <div className="list-icon bg-teal">
                  <ImageWithBasePath src="assets/img/icons/list-icon-07.svg" alt="img" />
                </div>
                <h6>Home Care</h6>
              </Link>
            </h6>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* /List */}
</>

  )
}

export default List