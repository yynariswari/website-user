import { useParams } from "react-router-dom";
import { posts } from "../data/posts";

const EditPost = () => {
  const { post_id } = useParams();
  const post = posts.find((p) => p.id == post_id);

  return (
    <div>
      <h2>Edit Post #{post_id}</h2>

      <p>
        <b>Judul:</b> {post.title}
      </p>
      <p>
        <b>Isi:</b> {post.body}
      </p>

      <input placeholder="Edit post... " />
      <br />
      <br />
      <button>Simpan </button>
    </div>
  );
};

export default EditPost;
