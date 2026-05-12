import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const BlankPageComponents = () => {
  return (
   <>
  {/* Breadcrumb */}
  <div className="breadcrumb-bar">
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
              <li className="breadcrumb-item">Pages</li>
              <li className="breadcrumb-item active">Blank Page</li>
            </ol>
            <h2 className="breadcrumb-title">Blank Page</h2>
          </nav>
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
  {/* Page Content */}
  <div className="content">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h5>Blank Page</h5>
        </div>
      </div>
    </div>
  </div>
  {/* /Page Content */}
</>

  )
}

export default BlankPageComponents