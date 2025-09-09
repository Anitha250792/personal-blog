import React from "react";

export default function PostList({ posts, onDelete }) {
  if (posts.length === 0) return <p>No posts yet!</p>;

  return (
    <div>
      {posts.map((post) => (
        <article key={post.id}>
          <h3>{post.title}</h3>
          <small>{new Date(post.createdAt).toLocaleString()}</small>
          <p>{post.content}</p>
          <button onClick={() => onDelete(post.id)}>Delete</button>
        </article>
      ))}
    </div>
  );
}
