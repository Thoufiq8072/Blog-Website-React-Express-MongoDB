import { Link } from "react-router"

// Static page with project and author context.
function AboutPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <h1 className="display-4 fw-bold mb-4">About This Project</h1>

          <p className="lead text-muted mb-5">
            Engineering a better way to share knowledge, one post at a time.
          </p>

          <section className="mb-5">
            <h3 className="fw-bold">The Mission</h3>
            <p className="lh-lg">
              Thoufi Blogs was created to bridge the gap between heavy data
              engineering concepts and modern web development. As a Data
              Engineer, I often find myself at the intersection of
              infrastructure and application logic. This blog serves as a
              digital garden where I document my learnings in
              <strong> PySpark, Airflow, and the MERN stack</strong>.
            </p>
          </section>

          <div className="card border-0 shadow-sm bg-light p-4 mb-5">
            <h4 className="fw-bold mb-3">Built With</h4>
            <div className="d-flex flex-wrap gap-3">
              <span className="badge bg-primary px-3 py-2">React & Vite</span>
              <span className="badge bg-dark px-3 py-2">Express.js</span>
              <span className="badge bg-success px-3 py-2">MongoDB</span>
              <span className="badge bg-info px-3 py-2">Bootstrap 5</span>
            </div>
          </div>

          <section>
            <h3 className="fw-bold">Connect With Me</h3>
            <p className="lh-lg">
              I’m always open to discussing data architectures, React
              optimizations, or the latest in the open-source world. Feel free
              to reach out through the{" "}
              <Link to="/contact" className="text-primary text-decoration-none">
                Contact Page
              </Link>
              !
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
