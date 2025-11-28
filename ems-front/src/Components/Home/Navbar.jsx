import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between", // logo left, links right
      alignItems: "center",            // vertical center
      padding: "12px 25px",
      backgroundColor: "#ffffff",
      color: "#000000",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    },
    logoContainer: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    logoImg: {
      width: "40px",
      height: "40px",
      objectFit: "contain",
    },
    logoText: {
      fontSize: "1.3rem",
      fontWeight: "600",
      color: "#000000",
    },
    navLinks: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    link: {
      color: "#000000",
      textDecoration: "none",
      fontSize: "1rem",
      fontWeight: "500",
      border: "1px solid #000000",
      padding: "6px 16px",
      borderRadius: "20px",
      transition: "all 0.3s ease",
    },
  };

  return (
    <nav style={styles.navbar}>
      {/* Left: Logo */}
      <div style={styles.logoContainer}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/11831/11831523.png"
          alt="EMS Logo"
          style={styles.logoImg}
        />
        <span style={styles.logoText}>EMS</span>
      </div>

      {/* Right: Nav Links */}
      <ul style={styles.navLinks}>
        <li>
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </li>
        <li>
          <Link to="/signup" style={styles.link}>
            Signup
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
