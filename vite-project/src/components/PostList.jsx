import React, { useEffect, useState } from "react";
import PostItem from "./PostItem";

function PostList({ userId }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, [userId]);

  return (
    <div style={{ marginTop: "10px", marginLeft: "20px" }}>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;