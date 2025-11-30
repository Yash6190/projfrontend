import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./ViewOrders.css";

function ViewOrders() {
  const [ordersdata, setOrdersdata] = useState([]);
  const [day, setDay] = useState("");
  const [pmode, setPmode] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const ordersPerPage = 5;
  const navigate = useNavigate();

  async function fetchOrdersFiltered(page = 1) {
    try {
      let params = { page, limit: ordersPerPage };
      if (day) params.day = day;
      if (pmode && pmode !== "all") params.pmode = pmode;

      const apiresp = await axios.get(`${process.env.REACT_APP_APIURL}/api/orders`, { params });

      if (apiresp.data.success === 1) {
        setOrdersdata(apiresp.data.odata);
        setCurrentPage(apiresp.data.currentPage);
        setTotalPages(apiresp.data.totalPages);
      } else if (apiresp.data.success === 0) {
        setOrdersdata([]);
        setTotalPages(1);
        toast.info("No orders found");
      } else {
        toast.error("Some error occurred, try again");
      }
    } catch (e) {
      toast.error("Error Occurred " + e.message);
    }
  }

  useEffect(() => {
    fetchOrdersFiltered(currentPage);
    // eslint-disable-next-line
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchOrdersFiltered(1); // reset to first page on filter change
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    fetchOrdersFiltered(newPage);
  };

  return (
    <div className="orders-page">
      {/* Breadcrumb */}
      <div className="breadcrumbs bg-light border-bottom py-2">
        <div className="container">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/adminhome" className="text-decoration-none">
                <span className="glyphicon glyphicon-home" /> Admin Home
              </Link>
            </li>
            <li className="breadcrumb-item active">View Orders</li>
          </ol>
        </div>
      </div>

      {/* Filters */}
      <div className="orders-filter container my-4">
        <form onSubmit={handleFilter} className="d-flex flex-wrap gap-3 align-items-center">
          <div>
            <label className="form-label me-2">Day:</label>
            <input
              type="date"
              className="form-control"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label me-2">Payment Mode:</label>
            <select
              className="form-select"
              value={pmode}
              onChange={(e) => setPmode(e.target.value)}
            >
              <option value="all">All</option>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
            </select>
          </div>
          <button type="submit" className="btn btn-info">
            Filter
          </button>
        </form>
      </div>

      {/* Orders Table */}
      <div className="orders-container container my-4">
        {ordersdata.length > 0 ? (
          <>
            <h2 className="orders-title mb-4" style={{ color: "#228b22" }}>
              <span role="img" aria-label="box">
                📦
              </span>{" "}
              List of Orders
            </h2>
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle orders-table">
                <thead className="table-primary">
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Username</th>
                    <th>Address</th>
                    <th>Payment Mode</th>
                    <th>Bill</th>
                    <th>Status</th>
                    <th>Update</th>
                  </tr>
                </thead>
                <tbody>
                  {ordersdata.map((data, i) => (
                    <tr key={i}>
                      <td>
                        <Link
                          to={`/orderitems?oid=${data._id}`}
                          className="text-decoration-none order-link"
                        >
                          {data._id}
                        </Link>
                      </td>
                      <td>
                        {data.orderDate
                          ? new Date(data.orderDate).toLocaleString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "N/A"}
                      </td>
                      <td>{data.username}</td>
                      <td>{data.address}</td>
                      <td>{data.pmode}</td>
                      <td>
                        ₹
                        {Number(data.billamt).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${data.status && data.status.toLowerCase()}`}
                          style={{
                            background:
                              data.status === "Delivered"
                                ? "#b7e6c9"
                                : data.status === "Shipped"
                                ? "#c4e3ed"
                                : "#e7e7e7",
                            color: "#222",
                            borderRadius: "12px",
                            padding: "0.45em 1em",
                            fontWeight: 500,
                          }}
                        >
                          {data.status}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() =>
                            navigate(`/updatestatus?oid=${data._id}&currst=${data.status}`)
                          }
                          className="btn btn-sm btn-warning"
                        >
                          Update
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="pagination d-flex justify-content-center align-items-center mt-4 gap-2">
              <button
                className="btn btn-outline-secondary"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                className="btn btn-outline-secondary"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <p className="no-orders text-center my-5">No orders available</p>
        )}
      </div>
    </div>
  );
}

export default ViewOrders;
