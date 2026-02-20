import { Link } from "react-router";
import axios from "axios";

// Reusable card for a single post preview.
function Post({ title, content, id, createdAt, onDeleteSuccess }) {
  async function deletePost(id) {
    try {
      const response = await axios.delete(`/api/posts/${id}`);
      console.log(response.data.message);
      onDeleteSuccess();
    } catch (error) {
      console.error("Could not delete post", error);
    }
  }

  return (
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <h2 className="card-title h4">{title}</h2>
          <div className="d-flex gap-2">
            <Link to={`/edit/${id}`} className="btn btn-outline-primary btn-sm me-2">
              <img src="/src/assets/pen-fill.svg" height="18px" alt="edit" />
            </Link>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => deletePost(id)}
            >
              <img
                src="/src/assets/trash-fill.svg"
                height="18px"
                alt="delete"
              />
            </button>
          </div>
        </div>

        <p className="text-muted small mb-2">
          Published on: {new Date(createdAt).toLocaleDateString()}
        </p>

        <p className="card-text">
          {content.substring(0, 150)}...
          <Link
            to={`/posts/${id}`}
            state={{ post: { id, title, content, createdAt } }}
            className="ms-2 text-decoration-none"
          >
            Read More
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Post;
