import { useParams } from "react-router-dom";
import { useState } from "react";
import PostHistory from "./PostHistory";

const UserEditPost = () => {
  const { postId } = useParams();
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div>
      <h2>Edit Post (Parent) - ID {postId}</h2>

      {!showHistory && (
        <>
          <input type="text" placeholder="Judul Baru" />
          <br />
          <br />
          <textarea placeholder="Isi Baru"></textarea>
          <br />
          <br />
          <button onClick={() => setShowHistory(true)}>
            Lihat History (Child)
          </button>
        </>
      )}

      {showHistory && (
        <>
          <PostHistory />
          <button onClick={() => setShowHistory(false)}>
            Kembali ke Parent
          </button>
        </>
      )}
    </div>
  );
};

export default UserEditPost;
