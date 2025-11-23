const UserCard = ({ user }) => {
  return (
    <div style={{ border: "1px solid gray", padding: "8px", margin: "8px 0" }}>
      <h4>{user.name}</h4>
      <p>{user.email}</p>
    </div>
  );
};

export default UserCard;
