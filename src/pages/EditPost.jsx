
import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    const post = savedPosts.find(
      (item) => String(item.id) === id
    );

    if (post) {
      setTitle(post.title);
      setBody(post.body);
    } else {
      setError("Post not found or cannot be edited.");
    }
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    const updatedPosts = savedPosts.map((post) =>
      String(post.id) === id
        ? {
            ...post,
            title: title.trim(),
            body: body.trim(),
          }
        : post
    );

    localStorage.setItem(
      "blogPosts",
      JSON.stringify(updatedPosts)
    );

    navigate(`/posts/${id}`);
  }

  if (error === "Post not found or cannot be edited.") {
    return (
      <div>
        <h2>{error}</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Edit Blog Post</h1>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Post Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="body">Post Content</label>
        <textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditPost;
