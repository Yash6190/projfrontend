import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import "./OrderH.css";

function OrderHistory() {
  const [ordersdata, setordersdata] = useState([]);
  const navigate = useNavigate();
  const udata = useSelector((state) => state.auth.user);

  async function fetchorders() {
    try {
      const apiresp = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getuserorders?uname=${udata.username}`,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        setordersdata(apiresp.data.odata);
      } else if (apiresp.data.success === 0) {
        setordersdata([]);
        toast.info("No orders found");
      } else {
        toast.error("Some error occurred, try again");
      }
    } catch (e) {
      toast.error("Error Occurred " + e.message);
    }
  }

  useEffect(() => {
    // Protect this page
    if (!udata) {
      toast.info("Please login to view orders");
      navigate("/login");
      return;
    }

    fetchorders();
  }, [udata, navigate]);

  return (
    <>
      {/* Breadcrumbs */}
      <div className="order-breadcrumbs">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <Link to="/homepage">
                <span className="glyphicon glyphicon-home"></span> Home
              </Link>
            </li>
            <li className="active">Order History</li>
          </ol>
        </div>
      </div>

      {/* Orders Table */}
      <div className="order-history-container">
        <div className="container">
          {ordersdata.length > 0 ? (
            <>
              <h2 className="order-title">My Orders</h2>

              <table className="order-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Address</th>
                    <th>Payment Mode</th>
                    <th>Bill</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ordersdata.map((data) => (
                    <tr key={data._id}>
                      <td>
                        <Link className="order-link" to={`/orderitems?oid=${data._id}`}>
                          {data._id}
                        </Link>
                      </td>
                      <td>{data.address}</td>
                      <td>{data.pmode}</td>
                      <td>₹{data.billamt}</td>
                      <td>
                        <span className={`status-badge ${data.status.toLowerCase()}`}>
                          {data.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="order-count">{ordersdata.length} orders found</p>
            </>
          ) : (
            <div className="no-orders">No orders to display</div>
          )}
        </div>
      </div>
    </>
  );
}

export default OrderHistory;
