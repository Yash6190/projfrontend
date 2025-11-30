import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { setLogout } from "../store/authSlice";   // ✅ FIXED IMPORT
import "./HeaderNav.css";

function HeaderNav() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const searchTimeout = useRef(null);

  const { user, isLoggedIn } = useSelector((state) => state.auth);

  const [stext, setstext] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handlelogout = () => {
    dispatch(setLogout());            // ✅ FIXED
    toast.info("You have successfully logged out");
    navigate("/login");
  };

  const handlesearch = (e) => {
    e.preventDefault();
    if (!stext.trim()) return;
    navigate(`/search?s=${encodeURIComponent(stext.trim())}`);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setstext(val);

    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      if (val.trim()) {
        navigate(`/search?s=${encodeURIComponent(val.trim())}`);
      }
    }, 500);
  };

  return (
    <header className="header-container">
      <div className="header-inner">

        {/* LOGO */}
        <div className="logo">
          <Link to="/homepage">SuperMarket</Link>
        </div>

        {/* MOBILE MENU */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <i className={menuOpen ? "fa fa-times" : "fa fa-bars"}></i>
        </button>

        {/* NAVIGATION */}
        <nav className={`nav-links ${menuOpen ? "show" : ""}`}>
          <Link to="/homepage" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/categories" onClick={() => setMenuOpen(false)}>Store</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Support</Link>

          {/* SEARCH BOX */}
          <form onSubmit={handlesearch} className="search-box">
            <input
              type="search"
              placeholder="Search"
              value={stext}
              onChange={handleSearchChange}
            />
          </form>

          {/* USER SECTION */}
          {!isLoggedIn ? (
            <Link to="/login" className="nav-icon" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-user"></i>
            </Link>
          ) : (
            <>
              {/* ⭐ SHOW USERNAME */}
              <span className="welcome-user">
                Hi, {user?.name || user?.username}
              </span>

              <button className="nav-icon" onClick={handlelogout}>
                <i className="fa fa-sign-out"></i>
              </button>

              <Link to="/orderhistory" className="nav-icon" onClick={() => setMenuOpen(false)}>
                <i className="fa fa-list"></i>
              </Link>

              <button
                className="nav-icon"
                onClick={() => {
                  navigate("/showcart");
                  setMenuOpen(false);
                }}
              >
                <i className="fa fa-shopping-bag"></i>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default HeaderNav;
