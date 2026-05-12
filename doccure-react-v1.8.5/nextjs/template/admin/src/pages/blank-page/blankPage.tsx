"use client";
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const BlankPageComponent = () => {
  return (
    <>
  {/* Page Wrapper */}
  <div className="page-wrapper">
    <div className="content container-fluid">
      {/* Page Header */}
      <div className="page-header">
        <div className="row">
          <div className="col-sm-12">
            <h3 className="page-title">Blank Page</h3>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href={all_routes.adminDashboard}>Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Blank Page</li>
            </ul>
          </div>
        </div>
      </div>
      {/* /Page Header */}
      <div className="row">
        <div className="col-sm-12">Contents here</div>
      </div>
    </div>
  </div>
  {/* /Page Wrapper */}
</>

  )
}

export default BlankPageComponent