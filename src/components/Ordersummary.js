import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Ordersummary() {
  const navigate = useNavigate();

  // ⬅️ Get logged-in user from Redux
  const udata = useSelector((state) => state.auth.user);

  const [oinfo, setOinfo] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchOrderDetails() {
    try {
      const apiresp = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getorderdetails?un=${udata.username}`,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        setOinfo(apiresp.data.odata);
      } else {
        toast.error("No recent order found");
      }
    } catch (err) {
      toast.error("Error Occurred: " + err.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    // Protect page
    if (!udata) {
      toast.info("Please login to continue");
      navigate("/login");
      return;
    }

    fetchOrderDetails();
  }, [udata, navigate]);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <h4>Loading order summary...</h4>
      </div>
    );
  }

  if (!oinfo) {
    return (
      <div className="container my-5 text-center">
        <h4>No recent order found</h4>
      </div>
    );
  }

  return (
    <>
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft">
            <li>
              <Link to="/homepage">
                <span className="glyphicon glyphicon-home"></span> Home
              </Link>
            </li>
            <li className="active">Order Summary</li>
          </ol>
        </div>
      </div>

      {/* Summary */}
      <div className="login">
        <div className="container">
          <h2>Order Summary</h2>

          <div className="login-form-grids animated wow slideInUp">
            <p>Thank you for shopping with us!</p>

            <p>
              Your order number is:
              <strong> {oinfo._id}</strong>
            </p>

            <p>
              Order placed on:
              <strong> {new Date(oinfo.orderDate).toLocaleString()}</strong>
            </p>

            <p>Your delivery address:</p>

            <address className="border p-3 rounded bg-light">
              {oinfo.address}
            </address>

            <p>
              Payment Mode: <strong>{oinfo.pmode}</strong>
            </p>

            <p>
              Order Status: <strong>{oinfo.status}</strong>
            </p>

            <p>
              Total Bill Amount:
              <strong> ₹{oinfo.billamt}</strong>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Ordersummary;
