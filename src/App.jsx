import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import UserList from "./pages/UserList";
import UserDetail from "./pages/UserDetail";
import PostUser from "./pages/PostUser";
import EditPost from "./pages/EditPost";

const App = () => {
  return (
    <div>
      <nav style={{ display: "flex", gap: "16px" }}>
        <Link to="/">Home</Link>
        <Link to="/post">Posting</Link>
        <Link to="/users">List User</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:user_id" element={<UserDetail />} />
        <Route path="/post" element={<PostUser />} />
        <Route path="/edit/:post_id" element={<EditPost />} />
      </Routes>
    </div>
  );
};

export default App;
