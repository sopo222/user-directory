import React, { useState } from "react";
import PostList from "./PostList";

function UserCard({ user }) {
  const { name, email, phone, id } = user;
  const [showPosts, setShowPosts] = useState(false);

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      marginBottom: "10px"
    }}>
      <h3>👤 {name}</h3>
      <p>📧 {email}</p>
      <p>📞 {phone}</p>

      <button onClick={() => setShowPosts(!showPosts)}>
        {showPosts ? "Hide Posts" : "Show Posts"}
      </button>

      {showPosts && <PostList userId={id} />}
    </div>
  );
}

export default UserCard;
