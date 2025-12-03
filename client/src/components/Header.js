import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
} from "reactstrap";
import { useState } from "react";
import { Link } from "react-router-dom";

import { FaHome, FaUserAlt, FaSignOutAlt } from "react-icons/fa";
import { AiFillHeart } from "react-icons/ai";
import { MdAdminPanelSettings } from "react-icons/md";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <Navbar className="navigation" light expand="md">
      <NavbarBrand className="d-flex align-items-center">
        <img
          src="https://via.placeholder.com/60"
          alt="profile"
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            objectFit: "cover",
            marginRight: "12px",
            border: "2px solid #ddd",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "0.85rem", color: "#666" }}>Welcome,</span>
          <span
            style={{
              fontSize: "1.05rem",
              fontWeight: "600",
              color: "#333",
              textTransform: "capitalize",
              marginTop: "-2px",
            }}
          >
            User
          </span>
        </div>
      </NavbarBrand>

      <NavbarToggler onClick={toggle} />

      <Collapse isOpen={isOpen} navbar>
        <Nav className="ms-auto" navbar>
          <NavItem className="navs">
            <Link to="/home" className="nav-link">
              <FaHome style={{ marginRight: "6px" }} /> Home
            </Link>
          </NavItem>
          <NavItem className="navs">
            <Link to="/ontheway" className="nav-link">
              <AiFillHeart style={{ marginRight: "6px" }} /> Dashboard
            </Link>
          </NavItem>
          <NavItem className="navs">
            <Link to="/favorite" className="nav-link">
              <AiFillHeart style={{ marginRight: "6px" }} /> Favorite
            </Link>
          </NavItem>

          <NavItem className="navs">
            <Link to="/profile" className="nav-link">
              <FaUserAlt style={{ marginRight: "6px" }} /> Profile
            </Link>
          </NavItem>

          <NavItem className="navs">
            <Link to="/admin" className="nav-link">
              <MdAdminPanelSettings style={{ marginRight: "6px" }} /> Admin
            </Link>
          </NavItem>

          <NavItem className="navs">
            <Link to="/" className="nav-link">
              <FaSignOutAlt style={{ marginRight: "6px" }} /> Logout
            </Link>
          </NavItem>
        </Nav>
      </Collapse>
    </Navbar>
  );
};

export default Header;
