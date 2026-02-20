import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";

function EditPage({onUpdateSuccess}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", content: "" });

  // 1. Fetch current data to fill the form
  useEffect(() => {
    axios.get(`/api/posts/${id}`).then((res) => {
      setFormData({ title: res.data.title, content: res.data.content });
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/posts/${id}`, formData);
      if (onUpdateSuccess) onUpdateSuccess();
      navigate("/");
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm p-4 border-0 bg-body">
            <h1 className="mb-4 fw-bold">Edit Post</h1>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.title} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})} 
                />
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Content</label>
                <textarea 
                  className="form-control" 
                  rows="10" 
                  value={formData.content} 
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary px-4 shadow-sm">Update Post</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditPage;