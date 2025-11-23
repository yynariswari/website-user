import { useState } from "react";
import CommentItem from "../components/CommentItem";

const CommentUser = () => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Comment User</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis comment..."
      />
      <button
        onClick={() => {
          setComments([...comments, text]);
          setText("");
        }}
      >
        Add
      </button>

      <div style={{ marginTop: "10px" }}>
        {comments.map((c, i) => (
          <CommentItem key={i} text={c} />
        ))}
      </div>
    </div>
  );
};

export default CommentUser;
