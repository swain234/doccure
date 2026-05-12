"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const RegisterComponent = () => {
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
              <h1>Register</h1>
              <p className="account-subtitle">Access to our dashboard</p>
              {/* Form */}
              <form>
                <div className="mb-3">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Name"
                  />
                </div>
                <div className="mb-3">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Email"
                  />
                </div>
                <div className="mb-3">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Password"
                  />
                </div>
                <div className="mb-3">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Confirm Password"
                  />
                </div>
                <div className="mb-0">
                  <button className="btn btn-primary w-100" type="submit">
                    Register
                  </button>
                </div>
              </form>
              {/* /Form */}
              <div className="login-or">
                <span className="or-line" />
                <span className="span-or">or</span>
              </div>
              {/* Social Login */}
              <div className="social-login">
                <span>Register with</span>
                <a href="#" className="facebook">
                  <i className="fa-brands fa-facebook-f" />
                </a>
                <a href="#" className="google">
                  <i className="fa-brands fa-google" />
                </a>
              </div>
              {/* /Social Login */}
              <div className="text-center dont-have">
                Already have an account?{" "}
                <Link href={all_routes.login}>Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterComponent;
