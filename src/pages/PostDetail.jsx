
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const samplePosts = [
  {
    id: 1,
    title: "My First Day at University",
    body: "Today was my first day at university. I met new friends and learned about my courses.",
  },
  {
    id: 2,
    title: "How to Study Better",
    body: "Make a study plan, attend classes, and review your lessons every day.",
  },
  {
    id: 3,
    title: "Learning React",
    body: "React helps us build websites using small parts called components.",
  },
  {
    id: 4,
    title: "The Importance of Technology",
    body: "Technology helps us learn, communicate, and solve problems.",
  },
  {
    id: 5,
    title: "My Programming Journey",
    body: "I am learning JavaScript and React to become a software developer.",
  },
];

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [isSavedPost, setIsSavedPost] = useState(false);

  useEffect(() => {
    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    const userPost = savedPosts.find(
      (item) => String(item.id) === id
    );

    const selectedPost =
      userPost || samplePosts.find(
        (item) => String(item.id) === id
      );

    setPost(selectedPost || null);
    setIsSavedPost(Boolean(userPost));
  }, [id]);

  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    const updatedPosts = savedPosts.filter(
      (item) => String(item.id) !== id
    );

    localStorage.setItem(
      "blogPosts",
      JSON.stringify(updatedPosts)
    );

    navigate("/");
  }

  if (!post) {
    return (
      <div>
        <h2>Post not found!</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      {isSavedPost && (
        <div className="post-actions">
          <button
            className="edit-btn"
            onClick={() => navigate(`/posts/${id}/edit`)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      )}

      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default PostDetail;
