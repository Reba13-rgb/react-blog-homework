import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>My Blog</h2>

      <div>
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/new">
          New Post
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;