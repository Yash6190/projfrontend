import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <h3>Contact</h3>
            <ul className="address">
              <li>
                <i className="glyphicon glyphicon-map-marker"></i>
                <span>Chamba, Chowari, Himachal Pradesh, India</span>
              </li>
              <li>
                <i className="glyphicon glyphicon-envelope"></i>
                <a href="mailto:yashpathania61@gmail.com">
                  yashpathania61@gmail.com
                </a>
              </li>
              <li>
                <i className="glyphicon glyphicon-earphone"></i>
                +91 8091731204
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Information</h3>
            <ul className="info">
              <li><Link to="/about"><i className="fa fa-arrow-right"></i> About Us</Link></li>
              <li><Link to="/contact"><i className="fa fa-arrow-right"></i> Contact Us</Link></li>
              <li><Link to="/faq"><i className="fa fa-arrow-right"></i> FAQ's</Link></li>
              <li><Link to="/products"><i className="fa fa-arrow-right"></i> Special Products</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Category</h3>
            <ul className="info">
              <li><Link to="/categories"><i className="fa fa-arrow-right"></i> Groceries</Link></li>
              <li><Link to="/categories"><i className="fa fa-arrow-right"></i> Household</Link></li>
              <li><Link to="/categories"><i className="fa fa-arrow-right"></i> Personal Care</Link></li>
              <li><Link to="/categories"><i className="fa fa-arrow-right"></i> Packaged Foods</Link></li>
              <li><Link to="/categories"><i className="fa fa-arrow-right"></i> Beverages</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Profile</h3>
            <ul className="info">
              <li><Link to="/products"><i className="fa fa-arrow-right"></i> Store</Link></li>
              <li><Link to="/checkout"><i className="fa fa-arrow-right"></i> My Cart</Link></li>
              <li><Link to="/login"><i className="fa fa-arrow-right"></i> Login</Link></li>
              <li><Link to="/signup"><i className="fa fa-arrow-right"></i> Create Account</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="social-icons">
            <a href="#"><i className="fa fa-facebook"></i></a>
            <a href="#"><i className="fa fa-twitter"></i></a>
            <a href="#"><i className="fa fa-dribbble"></i></a>
            <a href="#"><i className="fa fa-vimeo"></i></a>
          </div>
          <p>© 2025 Super Market. All rights reserved</p>
          <p>Created by Yashvardhan Singh Pathania under guidance of GTB</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
