import "./AboutUs.css";
import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <>
      <div className="breadcrumbs bg-light py-3">
        <div className="container">
          <ol className="breadcrumb mb-0">
            <li>
              <Link to="/" className="text-decoration-none">
                <i className="bi bi-house-door-fill"></i> Home
              </Link>
            </li>
            <li className="active">About Us</li>
          </ol>
        </div>
      </div>

      <div className="about-container container py-5">
        <h2 className="about-title text-center mb-4">About SuperMarket</h2>

        <p className="about-text">
          Welcome to <strong>SuperMarket</strong>, your trusted online grocery
          store. We bring fresh products, daily essentials, and exclusive deals
          straight to your home at affordable prices.
        </p>

        <p className="about-text">
          With fast delivery, secure payments, and top-quality products,
          SuperMarket aims to make your shopping experience smooth, convenient,
          and enjoyable.
        </p>

        <h4 className="mt-4">Why Choose Us?</h4>
        <ul className="about-list">
          <li>✔ Fresh & Quality Checked Products</li>
          <li>✔ Best Prices & Seasonal Offers</li>
          <li>✔ Fast Home Delivery</li>
          <li>✔ Secure Payment Options</li>
          <li>✔ 24/7 Customer Support</li>
        </ul>
      </div>
    </>
  );
}

export default AboutUs;
