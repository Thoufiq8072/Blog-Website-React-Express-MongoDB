import { Link } from "react-router";

// Fixed footer with social profile links.
function Footer() {
  const year = new Date().getFullYear();
  return (
    <div className="fixed-bottom">
      <div className="container">
        <footer className="footer fixed-bottom bg-white d-flex flex-wrap justify-content-between align-items-center py-3 px-5 border-top">
          <div className="col-md-4 d-flex align-items-center">
            <Link
              to="/"
              className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1"
            >
              <img
                src="src/assets/chat-square-text.svg"
                alt=""
                height="30px"
                className="mt-1 px-2"
              />
            </Link>
            <span className="mb-3 mb-md-0 text-body-secondary">
              © {year} Company, Inc
            </span>
          </div>
          <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
            <li className="ms-3">
              <Link
                className="text-body-secondary"
                to="https://www.instagram.com/ft.thoufe?igsh=MW10bmdlbnV4NXRqbA=="
                target="_blank"
              >
                <img
                  src="src/assets/instagram.svg"
                  alt=""
                  height="30px"
                  className="mt-1 px-2"
                />
              </Link>
            </li>
            <li className="ms-3">
              <Link
                className="text-body-secondary"
                to="https://x.com/Thoufi9360?t=-KeOATLXH2W7DeUb3qMdCg&s=09"
                target="_blank"
              >
                <img
                  src="src/assets/twitter-x.svg"
                  alt=""
                  height="30px"
                  className="mt-1 px-2"
                />
              </Link>
            </li>
            <li className="ms-3">
              <Link
                className="text-body-secondary"
                to="https://www.facebook.com/share/EmpeF1Y2sPLsyikB/?mibextid=qi2Omg"
                target="_blank"
              >
                <img
                  src="src/assets/facebook.svg"
                  alt=""
                  height="30px"
                  className="mt-1 px-2"
                />
              </Link>
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}

export default Footer;
