import { users } from "../data";
import { Link } from "react-router-dom";
import CommentItem from "./CommentItem";

const PostCard = ({ post }) => {
  const user = users.find((u) => u.id === post.user_id);

  return (
    <div
      style={{ border: "1px solid #bbb", padding: "12px", margin: "12px 0" }}
    >
      <h3>{post.title}</h3>
      <p>
        <b>Oleh:</b> {user.name}
      </p>
      <p>{post.body}</p>

      <h4>Komentar:</h4>
      {post.comments.map((c, i) => {
        const commenter = users.find((u) => u.id === c.user_id);
        return <CommentItem key={i} text={c.text} name={commenter.name} />;
      })}

      <br />
      <Link to={`/edit/${post.id}`}>Edit Post </Link>
    </div>
  );
};

export default PostCard;
