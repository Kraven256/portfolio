import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          WR<span>.</span>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Waiga Reagan. All rights reserved.
        </p>
        <div className="footer-socials">
          <a href="#" className="social-icon"><FaGithub size={20} /></a>
          <a href="#" className="social-icon"><FaLinkedin size={20} /></a>
          <a href="#" className="social-icon"><FaTwitter size={20} /></a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
