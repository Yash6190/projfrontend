import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./SearchUser.css";

function SearchUser() {
  const [email, setEmail] = useState("");
  const [uinfo, setUinfo] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const apiresp = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/searchuser?email=${email}`,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        setUinfo(apiresp.data.udata);   // FIXED ✔
      } else {
        setUinfo(null);
        toast.info("User not found");
      }
    } catch (e) {
      toast.error("Error Occurred " + e.message);
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1">
            <li>
              <Link to="/adminhome">
                <span className="glyphicon glyphicon-home"></span> Admin Home
              </Link>
            </li>
            <li className="active">Search User</li>
          </ol>
        </div>
      </div>

      <div className="search-user-container">
        <h2 className="apple-heading">SEARCH USER</h2>

        <div className="search-card">
          <form onSubmit={handleSubmit} className="search-form-apple">
            <input
              type="email"
              placeholder="Enter email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="apple-input"
            />

            <button type="submit" className="apple-btn">
              Search
            </button>
          </form>

          {uinfo && (
            <div className="apple-result-card fade-in-up">
              <h3 className="result-title">User Details</h3>

              <table className="apple-info-table">
                <tbody>
                  <tr>
                    <th>Name</th>
                    <td>{uinfo.name}</td>
                  </tr>
                  <tr>
                    <th>Email (Username)</th>
                    <td>{uinfo.username}</td>
                  </tr>
                  <tr>
                    <th>Phone</th>
                    <td>{uinfo.phone}</td>
                  </tr>
                  <tr>
                    <th>User Type</th>
                    <td>{uinfo.usertype}</td>
                  </tr>
                  <tr>
                    <th>Status</th>
                    <td>
                      {uinfo.actstatus ? (
                        <span className="status-active">Active</span>
                      ) : (
                        <span className="status-inactive">Inactive</span>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <th>Created On</th>
                    <td>{new Date(uinfo.createdAt).toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default SearchUser;
