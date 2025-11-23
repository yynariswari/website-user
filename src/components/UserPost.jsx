import { useState } from "react";
import PreviewPost from "./PreviewPost";

const UserPost = () => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div>
      <h2>Post User (Parent)</h2>

      {!showPreview && (
        <div>
          <input type="text" placeholder="Judul Post" />
          <br />
          <br />
          <textarea placeholder="Isi Post"></textarea>
          <br />
          <br />

          <button onClick={() => setShowPreview(true)}>Preview (Child)</button>
        </div>
      )}

      {showPreview && (
        <>
          <PreviewPost />
          <button onClick={() => setShowPreview(false)}>
            Kembali ke Parent
          </button>
        </>
      )}
    </div>
  );
};

export default UserPost;
