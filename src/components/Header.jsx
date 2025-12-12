import { Link } from "react-router-dom";
import logoUrl from "../asset/logo.svg";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={{ background: "linear-gradient(to right, #032541, #01b4e4)" }}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src={logoUrl} alt="MovieDB Logo" style={{ height: "20px" }} />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item mx-2">
              <Link className="nav-link fw-semibold" to="/">
                Movies
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link fw-semibold" to="/">
                Popular
              </Link>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link fw-semibold" href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">
                About
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
