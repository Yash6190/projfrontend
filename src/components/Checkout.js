import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

function Checkout() {
  const [pmode, setpmode] = useState("");
  const [address, setaddress] = useState("");
  const [holderName, setHolderName] = useState("");
  const [cardNo, setCardNo] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiry, setExpiry] = useState("");

  const navigate = useNavigate();

  // GET USER FROM REDUX
  const { user, isLoggedIn } = useSelector((state) => state.auth);

  // FIX: Redirect only inside useEffect
 useEffect(() => {
  if (user === null) {
    // not logged in
    toast.info("Please login to continue");
    navigate("/login");
  }
}, [user, navigate]);


  async function handlesubmit(e) {
    e.preventDefault();

    if (!address.trim()) {
      toast.error("Shipping Address is required");
      return;
    }
    if (!pmode) {
      toast.error("Please select a payment mode");
      return;
    }

    if (pmode === "card") {
      if (!holderName || !cardNo || !cvv || !expiry) {
        toast.error("Please fill all card details");
        return;
      }
    }

    const cardetails =
      pmode === "card"
        ? {
            holderName,
            cardNumber: cardNo,
            cvv,
            expiry,
          }
        : null;

    const apidata = {
      billamt: Number(sessionStorage.getItem("carttotal")),
      address,
      pmode,
      carddetails: cardetails,
      username: user.username,
    };

    try {
      const apiresp = await axios.post(
        `${process.env.REACT_APP_APIURL}/api/saveorder`,
        apidata,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        toast.success("Order placed successfully!");
        navigate("/ordersummary");
      } else {
        toast.error("Error while placing order");
      }
    } catch (e) {
      toast.error("Error: " + e.message);
    }
  }

  return (
    <>
      <div className="breadcrumbs bg-light py-3">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none">
                  <i className="bi bi-house-door-fill"></i> Home
                </Link>
              </li>
              <li className="breadcrumb-item active">Checkout</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container my-5">
        <div className="card shadow p-4 mx-auto" style={{ maxWidth: 600 }}>
          <h2 className="mb-4 text-center">Checkout</h2>

          <form onSubmit={handlesubmit}>
            <div className="mb-3 fs-5">
              Your total bill amount is{" "}
              <strong>₹{sessionStorage.getItem("carttotal")}/-</strong>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Shipping Address</label>
              <textarea
                className="form-control"
                value={address}
                onChange={(e) => setaddress(e.target.value)}
                rows={3}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Payment Option
              </label>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="pmode"
                  value="cash on delivery"
                  checked={pmode === "cash on delivery"}
                  onChange={(e) => setpmode(e.target.value)}
                />
                <label className="form-check-label">Cash on Delivery</label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="pmode"
                  value="card"
                  checked={pmode === "card"}
                  onChange={(e) => setpmode(e.target.value)}
                />
                <label className="form-check-label">Card Payment</label>
              </div>
            </div>

            {/* CARD INPUTS */}
            {pmode === "card" && (
              <>
                <div className="mb-3">
                  <label className="form-label">Card Holder Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Card Number</label>
                  <input
                    type="text"
                    className="form-control"
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                  />
                </div>

                <div className="row">
                  <div className="col-6 mb-3">
                    <label className="form-label">CVV</label>
                    <input
                      type="password"
                      className="form-control"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label className="form-label">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            <button className="btn btn-primary w-100 py-2">
              Confirm Order
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Checkout;
