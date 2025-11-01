import React from "react";

function PostItem({ post }) {
  const { title, body } = post;

  return (
    <div style={{
      background: "#f8f8f8",
      padding: "10px",
      borderRadius: "8px",
      marginBottom: "8px"
    }}>
      <h4>{title}</h4>
      <p>{body}</p>
    </div>
  );
}

export default PostItem;