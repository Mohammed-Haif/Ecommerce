import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <img src={assets.company} alt="Company Logo" className="footer-logo" />

          <p className="footer-text">
            Our mobile e-commerce website is designed to make smartphone
            shopping simple, fast, and affordable — offering a wide range of the
            latest devices at the best prices.
          </p>

          <div className="footer-socials">
            <img src={assets.wp} alt="WhatsApp" />
            <img src={assets.fb} alt="Facebook" />
            <img src={assets.x} alt="Twitter" />
          </div>
        </div>

        {/* CENTER SECTION */}
        <div className="footer-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="footer-right">
          <h2>Get In Touch</h2>
          <ul>
            <li>📞 +91 1800 888 999</li>
            <li>📧 mobilcart@gmail.com</li>
          </ul>
        </div>
      </div>

      <hr />

      <p className="footer-bottom">
        © {new Date().getFullYear()} MobilCart — All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
