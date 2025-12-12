import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ background: "linear-gradient(to right, #032541, #01b4e4)", color: "white" }} className="py-5 mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h4 className="fw-bold mb-3">
              <span style={{ color: "#01d277" }}>🎬</span> MovieDB
            </h4>
            <p className="mb-3" style={{ opacity: 0.9 }}>
              Your ultimate source for movie information, ratings, and reviews. Powered by The Movie Database (TMDB).
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white" style={{ fontSize: "1.5rem", textDecoration: "none", opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                <i className="bi bi-facebook">📘</i>
              </a>
              <a href="#" className="text-white" style={{ fontSize: "1.5rem", textDecoration: "none", opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                <i className="bi bi-twitter">🐦</i>
              </a>
              <a href="#" className="text-white" style={{ fontSize: "1.5rem", textDecoration: "none", opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                <i className="bi bi-instagram">📷</i>
              </a>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">The Basics</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  About MovieDB
                </Link>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  Contact Us
                </a>
              </li>
              <li className="mb-2">
                <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  API
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-4 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">Community</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  Guidelines
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  Discussions
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  Leaderboard
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-4">
            <h6 className="fw-bold mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  Terms of Use
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none" style={{ opacity: 0.8, transition: "opacity 0.3s" }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.8}>
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <hr style={{ borderColor: "rgba(255, 255, 255, 0.2)", margin: "2rem 0 1.5rem" }} />
        <div className="text-center" style={{ opacity: 0.8 }}>
          <p className="mb-0">
            &copy; {new Date().getFullYear()} MovieDB. All rights reserved. Data provided by{" "}
            <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="text-white fw-semibold" style={{ textDecoration: "none" }}>
              TMDB
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
