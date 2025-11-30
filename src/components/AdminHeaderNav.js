import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { setLogout } from "../store/authSlice";
import "./AdminHeaderNav.css";

function AdminHeaderNav() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux user data
  const { user, isLoggedIn } = useSelector((state) => state.auth);

  const [stext, setstext] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handlelogout = () => {
    dispatch(setLogout()); // redux logout
    toast.info("You have successfully logged out");
    navigate("/login");
  };

  const handlesearch = (e) => {
    e.preventDefault();
    navigate(`/search?s=${stext}`);
  };

  return (
    <header className="admin-header">
      {/* Top Bar */}
      <div className="top-bar">
        <span>Welcome {isLoggedIn ? user?.name : "Guest"}</span>

        <div className="top-links">
          {isLoggedIn ? (
            <>
              <Link to="/changepassword">Change Password</Link>
              <Link to="/orderhistory">Order History</Link>

              <button onClick={handlelogout} className="logout-btn">
                Logout
              </button>

              <button
                onClick={() => navigate("/showcart")}
                className="cart-btn"
              >
                <i className="fa fa-shopping-cart"></i>
              </button>
            </>
          ) : (
            <>
              <Link to="/signup">Create Account</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="brand container">
          <h1>
            <Link to="/adminhome">SuperMarket</Link>
          </h1>
          <span className="tagline">Admin Dashboard</span>
        </div>

        {/* Hamburger for mobile */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={menuOpen ? "fa fa-times" : "fa fa-bars"}></i>
        </button>

        {/* Search Bar */}
        <form className="search-bar" onSubmit={handlesearch}>
          <input
            type="search"
            placeholder="Search products..."
            value={stext}
            onChange={(e) => setstext(e.target.value)}
            required
          />
          <button type="submit">
            <i className="fa fa-search"></i>
          </button>
        </form>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <div className="nav-item">
            <Link to="/adminhome">Home</Link>
          </div>
          <div className="nav-item">
            <Link to="/managecategory">Manage Category</Link>
          </div>
          <div className="nav-item">
            <Link to="/manageproduct">Manage Product</Link>
          </div>
          <div className="nav-item">
            <Link to="/vieworders">View Orders</Link>
          </div>
          <div className="nav-item">
            <Link to="/listofusers">View Members</Link>
          </div>
          <div className="nav-item">
            <Link to="/searchuser">Search Member</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default AdminHeaderNav;
