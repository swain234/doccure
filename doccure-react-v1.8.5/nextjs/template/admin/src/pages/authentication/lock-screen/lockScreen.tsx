"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const LockScreenComponent = () => {
  return (
    <div className="login-wrapper">
      <div className="container">
        <div className="loginbox">
          <div className="login-left">
            <ImageWithBasePath
              className="img-fluid"
              src="assets/img/logo.png"
              alt="Logo"
            />
          </div>
          <div className="login-right">
            <div className="login-right-wrap">
              <div className="lock-user">
                <ImageWithBasePath
                  className="rounded-circle"
                  src="assets/img/profiles/avatar-02.jpg"
                  alt="User Image"
                />
                <h4>John Doe</h4>
              </div>
              {/* Form */}
              <form action="index.html">
                <div className="mb-3">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Password"
                  />
                </div>
                <div className="mb-0">
                  <button className="btn btn-primary w-100" type="submit">
                    Enter
                  </button>
                </div>
              </form>
              {/* /Form */}
              <div className="text-center dont-have">
                Sign in as a different user?{" "}
                <Link href={all_routes.adminLogin}>Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LockScreenComponent;
