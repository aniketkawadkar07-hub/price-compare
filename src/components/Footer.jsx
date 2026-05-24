import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* About Section */}
        <div className="footer-section">
          <h3>About PriceHub</h3>
          <p>
            PriceHub is your trusted platform for comparing product prices across multiple sellers.
            We help you save money and make smarter purchasing decisions.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <div className="contact-item">
            <FiMail size={18} />
            <a href="mailto:support@pricehub.com">support@pricehub.com</a>
          </div>
          <div className="contact-item">
            <FiPhone size={18} />
            <a href="tel:+919834496670">+91 9834496670</a>
          </div>
          <div className="contact-item">
            <FiMapPin size={18} />
            <span>Pune, India</span>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="footer-social">
        <a href="#" aria-label="Facebook"><FiFacebook size={20} /></a>
        <a href="#" aria-label="Twitter"><FiTwitter size={20} /></a>
        <a href="https://instagram.com/aniketkawadkar1712" aria-label="Instagram"><FiInstagram size={20} /></a>
        <a href="https://www.linkedin.com/in/aniket-kawadkar?utm_source=share_via&utm_content=profile&utm_medium=member_ios" aria-label="LinkedIn"><FiLinkedin size={20} /></a>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; 2026 PriceHub. All rights reserved. | Made with ❤️ for smart shoppers</p>
        <p><b>Designed and made by team CodeX</b></p>
      </div>
    </footer>
  )
}

export default Footer
