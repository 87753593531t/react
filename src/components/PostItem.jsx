import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { FaRegComment } from "react-icons/fa";

function PostItem({ post }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="post">
      
      {/* Header */}
      <div className="post-header">
        <img src={post.profilePicture} className="avatar" />
        <span className="author">{post.author}</span>
      </div>

      {/* Image */}
      <img src={post.imageUrl} className="post-image" />

      {/* Like */}
      <div className="icons">
        <FaHeart
            onClick={() => setLiked(!liked)}
            className="icon"
            style={{ color: liked ? "red" : "black" }}
        />
        <FiSend className="icon" />
        <FaRegComment className="icon" />
        </div>
      {/* Text */}
      <div className="post-text">
        <b>{post.author}</b> {post.text}
      </div>

      {/* Tags */}
      <div className="tags">
        {post.tags.map((tag, index) => (
          <span key={index}>#{tag} </span>
        ))}
      </div>
    </div>
  );
}

export default PostItem;