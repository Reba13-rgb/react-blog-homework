import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadPosts() {
    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    setPosts([...savedPosts, ...samplePosts]);
    setLoading(false);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    const savedPosts = JSON.parse(
      localStorage.getItem("blogPosts") || "[]"
    );

    const updatedPosts = savedPosts.filter(
      (post) => String(post.id) !== String(id)
    );

    localStorage.setItem(
      "blogPosts",
      JSON.stringify(updatedPosts)
    );

    loadPosts();
  }

  if (loading) {
    return <h2>Loading posts...</h2>;
  }

  if (posts.length === 0) {
    return <h2>No blog posts available.</h2>;
  }

  const savedPosts = JSON.parse(
    localStorage.getItem("blogPosts") || "[]"
  );

  return (
    <div>
      <h1>Latest Blog Posts</h1>

      {posts.map((post) => {
        const isSavedPost = savedPosts.some(
          (savedPost) =>
            String(savedPost.id) === String(post.id)
        );

        return (
          <div className="post-card" key={post.id}>
            <h2>
              <Link to={`/posts/${post.id}`}>
                {post.title}
              </Link>
            </h2>

            <p>{post.body}</p>

            {isSavedPost && (
              <div>
                <Link to={`/posts/${post.id}/edit`}>
                  <button>Edit</button>
                </Link>

                <button onClick={() => handleDelete(post.id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Home;