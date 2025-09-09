import React, { useState, useEffect } from "react";

export default function App() {
  // posts state (not persisted yet)
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // update page title when posts change
  useEffect(() => {
    if (posts.length > 0) {
      document.title = posts[0].title + " — Blog";
    } else {
      document.title = "Personal Blog";
    }
  }, [posts]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toLocaleString(),
    };

    setPosts([newPost, ...posts]);
    setTitle("");
    setContent("");
  };

  const handleDelete = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "1rem", fontFamily: "sans-serif" }}>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1>Personal Blog</h1>
      </header>

      <main style={{ display: "flex", gap: "2rem" }}>
        {/* Sidebar form */}
        <aside style={{ flex: 1 }}>
          <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <h2>Add New Post</h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Content"
              rows={4}
            />
            <button type="submit">Publish</button>
          </form>
        </aside>

        {/* Post list */}
        <section style={{ flex: 2 }}>
          {posts.length === 0 ? (
            <p>No posts yet — add your first post!</p>
          ) : (
            posts.map((post) => (
              <article key={post.id} style={{ marginBottom: "1rem", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
                <h3>{post.title}</h3>
                <small>{post.createdAt}</small>
                <p>{post.content}</p>
                <button onClick={() => handleDelete(post.id)}>Delete</button>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
