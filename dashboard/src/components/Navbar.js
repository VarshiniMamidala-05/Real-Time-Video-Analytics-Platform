import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="top-navbar">
      <div className="brand">LiveWatch AI</div>

      <div className="nav-menu">
        <Link to="/">Dashboard</Link>
        <Link to="/frames">Frames</Link>
        <Link to="/metadata">Metadata</Link>
      </div>
    </div>
  );
}

export default Navbar;
