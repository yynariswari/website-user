import { users } from "../data";
import UserCard from "../components/UserCard";
import { Link } from "react-router-dom";

const UserList = () => {
  return (
    <div>
      <h2>List User</h2>

      {users.map((u) => (
        <Link key={u.id} to={`/users/${u.id}`}>
          <UserCard user={u} />
        </Link>
      ))}
    </div>
  );
};

export default UserList;
