import Post from "../components/Post/Post";

// Shows the post feed and pagination controls.
function HomePage({
  posts,
  setPage,
  page,
  totalPages,
  loading,
  onActionSuccess,
}) {
  if (loading) {
    return (
      <div className="container">
        <div className="loader">Loading posts...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="mt-3 mb-3">Home Page</h1>
      {posts && posts.length > 0 ? (
        posts.map((post) => (
          <Post
            key={post._id}
            id={post._id}
            title={post.title}
            content={post.content}
            createdAt={post.createdAt}
            onDeleteSuccess={onActionSuccess}
          />
        ))
      ) : (
        <p>No Blogs Available</p>
      )}
      {totalPages > 1 && (
        <nav aria-label="Page navigation" className="my-2">
          <ul className="pagination justify-content-center">
            {/* Previous Button */}
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button
                className="page-item btn btn-outline-primary me-2"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
              >
                &laquo; Previous
              </button>
            </li>

            {/* Page Indicator */}
            <li className="d-flex align-items-center mx-3">
              <span className="text-muted fw-bold">
                Page {page} of {totalPages}
              </span>
            </li>

            {/* Next Button */}
            <li
              className={`page-item ${page === totalPages ? "disabled" : ""}`}
            >
              <button
                className="page-item btn btn-outline-primary ms-2"
                onClick={() => setPage((p) => p + 1)}
                disabled={page === totalPages}
              >
                Next &raquo;
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

export default HomePage;
