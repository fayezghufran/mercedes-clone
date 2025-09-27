import React from "react";
import { BsInstagram } from "react-icons/bs";
import {
  FaChevronUp,
  FaFacebookSquare,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "../styles/Footer.css"

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-up">
            <FaChevronUp />
            <span>Up</span>
          </div>

          <div className="footer-columns">
            <ul>
              <li className="title">Popular Models</li>
              <li>Electric Cars</li>
              <li>SUV</li>
              <li>Cabriolets & Roadster</li>
              <li>Coupe</li>
              <li>Plug-in Hybrid</li>
            </ul>
            <ul>
              <li className="title">Buy a Vehicle</li>
              <li>Find a new Car</li>
              <li>Configure Your Car</li>
              <li>All brochures</li>
              <li>Model overview</li>
              <li>Corporate Program</li>
            </ul>
            <ul>
              <li className="title">Shopping Guide</li>
              <li>Book a test drive</li>
              <li>Nearest Showroom</li>
              <li>Finance</li>
              <li>Mercedes-Benz Collection</li>
            </ul>
            <ul>
              <li className="title">Owner</li>
              <li>Book a service appointment</li>
              <li>Owner's Manuals</li>
              <li>Service warranty terms</li>
              <li>Grievance Redressal</li>
              <li>FAQ</li>
            </ul>
            <ul>
              <li className="title">Technology</li>
              <li>About Mercedes me</li>
              <li>Connect services</li>
            </ul>
            <ul>
              <li className="title">Discover Mercedes</li>
              <li>Contact</li>
              <li>Secretarial Compliance Disclosure</li>
              <li>Press Release</li>
              <li>Careers</li>
              <li>Privacy</li>
              <li>Fair Practice Code</li>
              <li>Corporate Governance Policy (MBFS)</li>
              <li>Ombudsman Scheme for NBFS</li>
            </ul>
          </div>

          <hr />
          
          <div className="footer-bottom">
            <p>© 2025. Mercedes-Benz India Pvt. Ltd. All Rights Reserved</p>
            <p>Cookies</p>
            <p>Data protection</p>
            <div className="footer-socials">
              <FaFacebookSquare />
              <FaXTwitter />
              <FaYoutube />
              <BsInstagram />
              <FaLinkedin />
            </div>
          </div>

          <div className="footer-legal">
            <p>Legal Notice</p>
            <p>Caution - Fraudulent Job Offerings</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
