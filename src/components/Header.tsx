import { NavLink } from "react-router-dom";

function Header() {
  const linkStyle = {
    padding: "10px 20px",
    textDecoration: "none",
    marginRight: "10px",
  };

  const getNavStyle = ({ isActive }: { isActive: boolean }) => ({
    ...linkStyle,
    ...(isActive
      ? { backgroundColor: "red", color: "white" }
      : { backgroundColor: "transparent", color: "black" }),
  });

  return (
    <div style={{ marginBottom: "30px" }}>
      <NavLink to="/" style={getNavStyle}>
        Home
      </NavLink>
      <NavLink to="/contact" style={getNavStyle}>
        Contact
      </NavLink>
      <NavLink to="/about" style={getNavStyle}>
        About
      </NavLink>
        <NavLink to="/login" style={getNavStyle}>
        Login
      </NavLink>
      <NavLink to="/register" style={getNavStyle}>
        Register
      </NavLink>
      <NavLink to="/list-user" style={getNavStyle}>
        List User
      </NavLink>
    </div>
  );
}

export default Header;
