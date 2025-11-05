import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ background: "#ddd", padding: "10px"}}>
      <Link to="/" style={{ marginRight: "10px" }}>Főoldal</Link>
      <Link to="/support">Support</Link>
    </nav>
  );
};

export default Navbar;
