"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import React from "react";

const LoginComponent = () => {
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
              <h1>Login</h1>
              <p className="account-subtitle">Access to our dashboard</p>
              {/* Form */}
              <form>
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
                  <button className="btn btn-primary w-100" type="submit">
                    Login
                  </button>
                </div>
              </form>
              {/* /Form */}
              <div className="text-center forgotpass">
                <Link href={all_routes.forgotPassword}>Forgot Password?</Link>
              </div>
              <div className="login-or">
                <span className="or-line" />
                <span className="span-or">or</span>
              </div>
              {/* Social Login */}
              <div className="social-login">
                <span>Login with</span>
                <Link href="#" className="facebook">
                  <i className="fa-brands fa-facebook-f" />
                </Link>
                <Link href="#" className="google">
                  <i className="fa-brands fa-google" />
                </Link>
              </div>
              {/* /Social Login */}
              <div className="text-center dont-have">
                Don’t have an account?{" "}
                <Link href={all_routes.register}>Register</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginComponent;
