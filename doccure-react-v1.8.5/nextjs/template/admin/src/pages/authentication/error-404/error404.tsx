"use client";
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const Error404Component = () => {
  return (
<div className="error-box">
  <h1>404</h1>
  <h3 className="h2 mb-3">
    <i className="fa fa-warning" /> Oops! Page not found!
  </h3>
  <p className="h4 fw-medium">The page you requested was not found.</p>
  <Link href={all_routes.adminDashboard} className="btn btn-primary">
    Back to Home
  </Link>
</div>

  )
}

export default Error404Component