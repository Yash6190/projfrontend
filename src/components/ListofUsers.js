import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./ListofUsers.css"; // New styles

function ListofUsers() {
  const [alludata, setalludata] = useState([]);

async function fetchallusers() {
  try {
    let apiresp = await axios.get(`${process.env.REACT_APP_APIURL}/api/getallusers`, {
      withCredentials: true
    });

    // If access token expired -> try refresh
    if (apiresp.status === 403) {
      await axios.post(`${process.env.REACT_APP_APIURL}/api/refresh`, {}, { withCredentials: true });
      apiresp = await axios.get(`${process.env.REACT_APP_APIURL}/api/getallusers`, {
        withCredentials: true
      });
    }

    // Now process result
    if (apiresp.data.success === 1) {
      setalludata(apiresp.data.udata);
    } else if (apiresp.data.success === 0) {
      setalludata([]);
      toast.info("No users found");
    } else {
      toast.error("Some error occurred, try again");
    }
  } catch (e) {
    // If backend gave explicit 403 -> refresh already retried
    if (e.response && e.response.status === 403) {
      toast.error("Session expired. Please login again.");
    } else {
      toast.error("Error Occurred " + e.message);
    }
  }
}

useEffect(() => {
  fetchallusers();
}, []);

  async function handledelete(uid) {
    try {
      if (window.confirm("Are you sure to delete?")) {
        const apiresp = await axios.delete(`${process.env.REACT_APP_APIURL}/api/deluser/${uid}`);
        if (apiresp.data.success === 1) {
          toast.info("User deleted successfully");
          fetchallusers();
        } else if (apiresp.data.success === 0) {
          toast.info("User not deleted");
        } else {
          toast.error("Some error occurred, try again");
        }
      }
    } catch (e) {
      toast.error("Error Occurred " + e.message);
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
            <li>
              <Link to="/adminhome">
                <span className="glyphicon glyphicon-home" aria-hidden="true"></span>Admin Home
              </Link>
            </li>
            <li className="active">List of Users</li>
          </ol>
        </div>
      </div>

      <div className="users-container">
        {alludata.length > 0 ? (
          <>
            <h2 className="page-title">List of Users</h2>
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Username</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {alludata.map((data, i) => (
                  <tr key={i}>
                    <td>{data.name}</td>
                    <td>{data.phone}</td>
                    <td>{data.username}</td>
                    <td>
                      <button
                        onClick={() => handledelete(data._id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="record-count">{alludata.length} users found</p>
          </>
        ) : (
          <p className="no-data">No users available</p>
        )}
      </div>
    </>
  );
}

export default ListofUsers;
