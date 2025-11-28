import React from "react";

function Footer() {
  const styles = {
    footer: {
      flex: "0 0 100%", // fits 15% height in layout
      backgroundColor: "#ffffffff", // black footer
      color: "#000000ff", // white text
      textAlign: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "0.95rem",
      width: "100%",
      letterSpacing: "0.3px",
    },
    text: {
      margin: 0,
      opacity: 0.9,
    },
  };

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        © 2025 Employee Management System | All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;
