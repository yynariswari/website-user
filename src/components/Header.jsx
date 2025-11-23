import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header
      style={{ padding: "10px", background: "#eee", marginBottom: "20px" }}
    >
      <nav>
        <Link to="/">Home</Link> | <Link to="/users">List User</Link> |{" "}
        <Link to="/post-user">Post User</Link>
      </nav>
    </header>
  );
};

export default Header;
