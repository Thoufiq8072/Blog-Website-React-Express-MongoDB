import { useNavigate } from "react-router";
import axios from "axios";
import { useState } from "react";

// Page for creating a new blog post.
function CreatePage({ onPostCreated }) {
  const navigate = useNavigate();
  const [createPost, setCreatePost] = useState({ title: "", content: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await axios.post("/api/posts", createPost);
      console.log(response.data.message);
      setCreatePost({ title: "", content: "" });
      onPostCreated();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Error creating post:", error);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setCreatePost((prevValue) => {
      return { ...prevValue, [name]: value };
    });
  }

  return (
    <div className="container mt-3">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm p-4 border-0">
            <h1 className="mb-4 fw-bold">Compose</h1>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label fw-semibold">
                  Title Name
                </label>
                <input
                  type="text"
                  id="title"
                  className="form-control"
                  name="title"
                  value={createPost.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="content" className="form-label fw-semibold">
                  Content
                </label>
                <textarea
                  className="form-control"
                  name="content"
                  id="content"
                  rows="8"
                  value={createPost.content}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-primary px-4 py-2 shadow-sm"
              >
                Publish Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreatePage;
