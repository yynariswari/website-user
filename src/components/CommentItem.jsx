const CommentItem = ({ text, name }) => {
  return (
    <p>
      <b>{name}:</b> {text}
    </p>
  );
};

export default CommentItem;
