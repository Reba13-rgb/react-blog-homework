
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Please enter a post title.";
    }

    if (!body.trim()) {
      newErrors.body = "Please enter post content.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim(),
    };

    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    savedPosts.push(newPost);

    localStorage.setItem(
      "blogPosts",
      JSON.stringify(savedPosts)
    );

    navigate("/");
  }

  return (
    <div>
      <h1>Create New Post</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Post Title</label>
        <input
          id="title"
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {errors.title && <p>{errors.title}</p>}

        <label htmlFor="body">Post Content</label>
        <textarea
          id="body"
          placeholder="Write your post"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        {errors.body && <p>{errors.body}</p>}

        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

export default NewPost;
