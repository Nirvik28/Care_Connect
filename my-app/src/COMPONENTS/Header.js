import React, { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const Header = ({ brand, links }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const openLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const openRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const closeModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  // A simple function to simulate login failure and switch modal to Register
  // You can replace this with your real login failure logic and callback
  const onLoginFail = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          {/* Brand name */}
          <a className="navbar-brand" href="#">
            {brand}
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* Nav links */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {links.map((link, index) => (
                <li className="nav-item" key={index}>
                  <a className="nav-link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Search form */}
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>

            {/* Login button */}
            <button
              className="btn btn-primary ms-3"
              onClick={openLogin}
              aria-label="Open Login"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay" onClick={closeModals}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <LoginForm onLoginFail={onLoginFail} closeModal={closeModals} />
            <p>
              Don't have an account?{" "}
              <button className="btn btn-link p-0" onClick={openRegister}>
                Register here
              </button>
            </p>
            <button onClick={closeModals} className="btn btn-secondary">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegister && (
        <div className="modal-overlay" onClick={closeModals}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <RegisterForm closeModal={closeModals} />
            <p>
              Already have an account?{" "}
              <button className="btn btn-link p-0" onClick={openLogin}>
                Login here
              </button>
            </p>
            <button onClick={closeModals} className="btn btn-secondary">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
