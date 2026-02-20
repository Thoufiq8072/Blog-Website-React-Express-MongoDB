import "./App.css";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import axios from "axios";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";
import CreatePage from "./Pages/CreatePage";
import PostPage from "./Pages/PostPage";
import EditPage from "./Pages/EditPage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

// Root app component: loads posts and wires page routes.
function App() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Triggers a posts refresh after create/delete actions.
  function triggerRefresh(){setRefreshTrigger(prev => prev + 1)}

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        const response = await axios.get(`/api/posts?page=${page}&limit=10`);
        setPosts(response.data.posts); 
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, [page, refreshTrigger]);

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage posts={posts} loading={loading} onActionSuccess={triggerRefresh} totalPages={totalPages} page={page} setPage={setPage} />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />  
        <Route path="create" element={<CreatePage onPostCreated={triggerRefresh}/>} />
        <Route path="posts/:id" element={<PostPage posts={posts} />} />
        <Route path="edit/:id" element={<EditPage onUpdateSuccess={triggerRefresh}/>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
