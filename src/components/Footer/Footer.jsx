import React from "react";
import "./styles.css";


function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer container-fluid">
    
    <p className="footer-text t1">SPACEX © {currentYear}</p>
    <a href="#"><p className="footer-text t2">PRIVACY</p></a>
    <a href="#"><p className="footer-text t3">SUPPLIERS</p></a>
     
    </footer>
  );
}

export default Footer;
