import { Link, NavLink } from "react-router";
import UseTheme from "./UseTheme";

// Top navigation bar with route links and theme toggle.
function Header() {
  const { theme, toggleTheme } = UseTheme();

  return (
    <div className="fixed-top border-bottom shadow-sm">
      <div className="container">
        <header className="d-flex flex-wrap justify-content-center align-items-center py-3">
          <Link
            to="/"
            className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
          >
            <img
              src="/src/assets/chat-square-text.svg"
              alt="logo"
              height="30px"
              className="px-2"
            />
            <span className="fs-4 fw-bold">Thoufi Blogs</span>
          </Link>

          <ul className="nav nav-pills align-items-center">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                aria-current="page"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Contact Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/create"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Create post
              </NavLink>
            </li>
            <li className="nav-item ms-3">
              <button
                onClick={toggleTheme}
                className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
                style={{ width: "40px", height: "40px" }}
              >
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            </li>
          </ul>
        </header>
      </div>
    </div>
  );
}

export default Header;
