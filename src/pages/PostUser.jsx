import { posts } from "../data/posts";
import PostCard from "../components/PostCard";

const PostUser = () => {
  return (
    <div>
      <h2>Daftar Postingan</h2>
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
};

export default PostUser;
