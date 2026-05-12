"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const ForgotPasswordComponent = () => {
  return (
    <div className="login-wrapper">
      <div className="container">
        <div className="loginbox">
          <div className="login-left">
            <ImageWithBasePath
              className="img-fluid"
              src="assets/img/logo-white.png"
              alt="Logo"
            />
          </div>
          <div className="login-right">
            <div className="login-right-wrap">
              <h1>Forgot Password?</h1>
              <p className="account-subtitle">
                Enter your email to get a password reset link
              </p>
              {/* Form */}
              <form>
                <div className="mb-3">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Email"
                  />
                </div>
                <div className="mb-0">
                  <button className="btn btn-primary w-100" type="submit">
                    Reset Password
                  </button>
                </div>
              </form>
              {/* /Form */}
              <div className="text-center dont-have">
                Remember your password?{" "}
                <Link href={all_routes.login}>Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordComponent;
