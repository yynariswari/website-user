import { useParams } from "react-router-dom";
import { useState } from "react";
import CommentList from "./CommentList";

const UserComment = () => {
  const { userId } = useParams();
  const [showComments, setShowComments] = useState(false);

  return (
    <div>
      <h2>Comment User (Parent) - ID {userId}</h2>

      {!showComments && (
        <button onClick={() => setShowComments(true)}>
          Lihat List Komentar (Child)
        </button>
      )}

      {showComments && (
        <>
          <CommentList />
          <button onClick={() => setShowComments(false)}>
            Kembali ke Parent
          </button>
        </>
      )}
    </div>
  );
};

export default UserComment;
