import { useParams } from "react-router-dom";
import { users } from "../data";
import { useState } from "react";
import UserBio from "../components/UserBio";

const UserDetail = () => {
  const { user_id } = useParams();
  const user = users.find((u) => u.id == user_id);

  const [showBio, setShowBio] = useState(false);

  return (
    <div>
      <h2>Detail User</h2>
      <h3>{user.name}</h3>
      <p>{user.email}</p>

      {!showBio && (
        <button onClick={() => setShowBio(true)}>Lihat Bio (Child)</button>
      )}

      {showBio && (
        <>
          <UserBio address={user.address} />
          <button onClick={() => setShowBio(false)}>Tutup Bio</button>
        </>
      )}
    </div>
  );
};

export default UserDetail;
