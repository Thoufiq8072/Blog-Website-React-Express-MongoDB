import { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router";
import axios from "axios";

// Single post page with fallback fetch if post was not preloaded.
function PostPage({ posts = [] }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const postFromState = location.state?.post;
  const postFromProps = posts.find((item) => item._id === id);

  const [post, setPost] = useState(postFromState || postFromProps || null);
  const [loading, setLoading] = useState(!post);

  useEffect(() => {
    if (!post) {
      async function fetchSinglePost() {
        try {
          const response = await axios.get(`/api/posts/${id}`);
          setPost(response.data);
        } catch (err) {
          console.error(`Post not found in DB : ${err}`);
        } finally {
          setLoading(false);
        }
      }
      fetchSinglePost();
    }
  }, [id, post]);

  if (loading) {
    return (
      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!post)
    return (
      <div className="container mt-5 text-center">
        <h1 className="display-4 text-danger">404</h1>
        <p className="lead">
          Oops! The article you are looking for has vanished.
        </p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Return Home
        </button>
      </div>
    );

  return (
    <div className="container mt-3">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          {/* Article Header */}
          <header className="mb-5">
            <h1 className="display-4 fw-bold">{post.title}</h1>
            <p className="text-muted">
              Published on{" "}
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <hr />
          </header>

          {/* Article Content */}
          <article style={{ fontSize: "1.2rem", lineHeight: "1.8" }}>
            {post.content.split("\n").map((p, i) => (
              <p key={i} className="mb-4">
                {p}
              </p>
            ))}
          </article>

          {/* Navigation */}
          <div className="mt-5 pt-4 border-top">
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/")}
            >
              ← Back to Blogs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostPage;
