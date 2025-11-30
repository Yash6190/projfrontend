import { Link } from "react-router-dom";
import "./AdminHome.css";

function AdminHome() {
  return (
    <>
      <div className="admin-header-banner">
        <h1>WELCOME ADMIN</h1>
        <div className="underline"></div>
      </div>

      <div className="dashboard-container">

        {/* STATS CARDS */}
        <div className="stats-grid">
          <div className="stat-card">
            <i className="fa fa-users"></i>
            <h3>Members</h3>
            <p>Manage all registered users</p>
          </div>

          <div className="stat-card">
            <i className="fa fa-cubes"></i>
            <h3>Products</h3>
            <p>View and update store inventory</p>
          </div>

          <div className="stat-card">
            <i className="fa fa-list"></i>
            <h3>Categories</h3>
            <p>Organize products by categories</p>
          </div>

          <div className="stat-card">
            <i className="fa fa-shopping-cart"></i>
            <h3>Orders</h3>
            <p>Track customer orders</p>
          </div>
        </div>

        {/* MANAGEMENT LINKS */}
        <div className="management-section">
          <h2>Quick Actions</h2>
          <div className="action-grid">

            <Link to="/manageproduct" className="action-card">
              <i className="fa fa-cubes"></i>
              <span>Manage Products</span>
            </Link>

            <Link to="/managecategory" className="action-card">
              <i className="fa fa-list"></i>
              <span>Manage Categories</span>
            </Link>

            <Link to="/vieworders" className="action-card">
              <i className="fa fa-shopping-cart"></i>
              <span>View Orders</span>
            </Link>

            <Link to="/listofusers" className="action-card">
              <i className="fa fa-users"></i>
              <span>View Users</span>
            </Link>

            <Link to="/searchuser" className="action-card">
              <i className="fa fa-search"></i>
              <span>Search User</span>
            </Link>
          </div>
        </div>

      </div>
    </>
  );
}

export default AdminHome;
