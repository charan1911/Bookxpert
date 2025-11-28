import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Footer from "./Footer";

function HomeFrontPage() {
  const [vh, setVh] = useState(window.innerHeight * 0.01);

  // 🔄 Update height dynamically for mobile browsers
  useEffect(() => {
    const handleResize = () => setVh(window.innerHeight * 0.01);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    height: `${vh * 100}px`, // use real viewport height (fix mobile scroll)

  };

  const sectionStyle = {
    display: "flex",
    flexDirection: "column",
  };

  return (
    <div style={containerStyle}>
      <div style={{ ...sectionStyle, flex: "0 0 10%" }}>
        <Navbar />
      </div>
      <div style={{ ...sectionStyle, flex: "1 0 80%" }}>
        <Banner />
      </div>
      <div style={{ ...sectionStyle, flex: "0 0 10%" }}>
        <Footer />
      </div>
    </div>
  );
}

export default HomeFrontPage;
