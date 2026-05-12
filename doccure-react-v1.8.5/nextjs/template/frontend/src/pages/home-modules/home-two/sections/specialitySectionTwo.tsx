
import Link from "next/link"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { all_routes } from "../../../../routes/all_routes"


const SpecialitySectionTwo = () => {
  return (
<>
  {/* Speciality Section */}
  <section className="section speciality-section-two">
    <div className="container">
      <div className="section-header section-header-two">
        <div className="section-sub-title">
          <ImageWithBasePath src="assets/img/icons/section-icon.svg" alt="icon" />
          Pricing Plan
        </div>
        <h2 className="section-title mb-0">
          Choose the <span>Plans of your Needs</span>
        </h2>
      </div>
      <div className="row align-items-end g-4">
        {/* Price Item */}
        <div className="col-xl-3 col-md-6 d-flex">
          <div
            className="price-item flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="price-header">
              <p className="sub-title">Free</p>
              <div className="price">
                $0<span>/monthly</span>
              </div>
              <Link href={all_routes.login} className="btn btn-md btn-dark">
                Get Started
              </Link>
            </div>
            <div className="price-body">
              <h3>What’s included</h3>
              <ul>
                <li>1 Users</li>
                <li>EMR / EHR</li>
                <li>Billing &amp; Payments</li>
                <li>Family Account Management</li>
                <li>Order Tests, Track Samples</li>
                <li>Report Generation</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Price Item End */}
        {/* Price Item */}
        <div className="col-xl-3 col-md-6 d-flex">
          <div
            className="price-item flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="price-header">
              <p className="sub-title">Basic</p>
              <div className="price">
                $39<span>/monthly</span>
              </div>
              <Link href={all_routes.login} className="btn btn-md btn-dark">
                Get Started
              </Link>
            </div>
            <div className="price-body">
              <h3>What’s included</h3>
              <ul>
                <li>10 Users</li>
                <li>Pharmacy Access</li>
                <li>Automate Billing</li>
                <li>Family Account Management</li>
                <li>Order Tests, Track Samples</li>
                <li>Analytics &amp; Reports</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Price Item End */}
        {/* Price Item */}
        <div className="col-xl-3 col-md-6 d-flex">
          <div
            className="price-item active flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <span className="recommend">Recommended</span>
            <div className="price-header">
              <p className="sub-title">Premium</p>
              <div className="price">
                $99<span>/monthly</span>
              </div>
              <Link href={all_routes.login} className="btn btn-md btn-dark">
                Get Started
              </Link>
            </div>
            <div className="price-body">
              <h3>What’s included</h3>
              <ul>
                <li>100 Users</li>
                <li>Billing &amp; Invoicing</li>
                <li>Dedicated Support</li>
                <li>Family Account Management</li>
                <li>Order Tests, Track Samples</li>
                <li>Analytics &amp; Reports</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Price Item End */}
        {/* Price Item */}
        <div className="col-xl-3 col-md-6 d-flex">
          <div
            className="price-item flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="price-header">
              <p className="sub-title">Enterprise</p>
              <div className="price">
                $129<span>/monthly</span>
              </div>
              <Link href={all_routes.login} className="btn btn-md btn-dark">
                Get Started
              </Link>
            </div>
            <div className="price-body">
              <h3>What’s included</h3>
              <ul>
                <li>Unlimited Users</li>
                <li>Pharmacy Access</li>
                <li>Dedicated Support</li>
                <li>Family Account Management</li>
                <li>Order Tests, Track Samples</li>
                <li>Analytics &amp; Reports</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Price Item End */}
      </div>
    </div>
  </section>
  {/* Speciality Section End */}
</>

  )
}

export default SpecialitySectionTwo