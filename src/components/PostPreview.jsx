const PostPreview = ({ text }) => {
  return (
    <div style={{ background: "#eee", padding: "10px", marginTop: "10px" }}>
      <h4>Preview Post:</h4>
      <p>{text}</p>
    </div>
  );
};

export default PostPreview;
