import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

function ShowCart() {
  const [cartdata, setCartdata] = useState([]);
  const [gtotal, setGtotal] = useState(0);

  const navigate = useNavigate();
  const udata = useSelector((state) => state.auth.user); // ⬅️ REDUX AUTH

  // ============================
  // Fetch Cart API
  // ============================
  async function fetchCart() {
    if (!udata || !udata.username) return;

    try {
      const apiresp = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getcart?uname=${udata.username}`,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        setCartdata(apiresp.data.cdata);
      } else {
        setCartdata([]);
      }
    } catch (e) {
      toast.error("Error Occurred: " + e.message);
    }
  }

  useEffect(() => {
    if (udata) {
      fetchCart();
    } else {
      toast.info("Please login first");
      navigate("/login");
    }
  }, [udata]);

  // ============================
  // Grand Total Calculation
  // ============================
  useEffect(() => {
    let gtot = 0;
    cartdata.forEach((item) => {
      gtot += Number(item.totalcost) || 0;
    });
    setGtotal(gtot);
  }, [cartdata]);

  // ============================
  // Delete Cart Item
  // ============================
  async function handleDelete(id) {
    try {
      if (window.confirm("Are you sure to delete?")) {
        const apiresp = await axios.delete(
          `${process.env.REACT_APP_APIURL}/api/delfromcart/${id}`
        );

        if (apiresp.data.success === 1) {
          toast.success("Product removed");
          fetchCart();
        } else {
          toast.error("Unable to delete");
        }
      }
    } catch (e) {
      toast.error("Error Occurred: " + e.message);
    }
  }

  // ============================
  // Proceed to Checkout
  // ============================
  const onCheckout = () => {
    sessionStorage.setItem("carttotal", gtotal);
    navigate("/checkout");
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="bg-light py-2 mb-4 shadow-sm">
        <div className="container">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/homepage">Home</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Your Shopping Cart
            </li>
          </ol>
        </div>
      </nav>

      <div className="container my-5">
        {cartdata.length > 0 ? (
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h3 className="mb-4">🛒 Your Shopping Cart</h3>

              {/* Cart Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle table-bordered">
                  <thead className="table-light">
                    <tr>
                      <th>Picture</th>
                      <th>Name</th>
                      <th>Rate</th>
                      <th>Quantity</th>
                      <th>Total Cost</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cartdata.map((item, i) => (
                      <tr key={i}>
                        <td>
                          <img
                            src={`uploads/${
                              Array.isArray(item.picname)
                                ? item.picname[0]
                                : item.picname
                            }`}
                            alt="product"
                            className="img-fluid rounded"
                            style={{ height: "75px" }}
                          />
                        </td>

                        <td className="fw-semibold">{item.pname}</td>
                        <td>
                          <span className="badge bg-secondary">
                            ₹{item.rate}
                          </span>
                        </td>
                        <td>{item.qty}</td>
                        <td className="fw-bold text-success">
                          ₹{item.totalcost}
                        </td>

                        <td>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="btn btn-sm btn-outline-danger"
                          >
                            <i className="bi bi-trash"></i> Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              <div className="d-flex justify-content-between align-items-center mt-4">
                <p>
                  <strong>{cartdata.length}</strong> product(s)
                </p>
                <h5 className="text-success fw-bold">Total: ₹{gtotal}/-</h5>
              </div>

              {/* Checkout Button */}
              <div className="text-end mt-4">
                <button className="btn btn-primary btn-lg" onClick={onCheckout}>
                  <i className="bi bi-credit-card"></i> Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-5">
            <h4 className="text-muted">Your cart is empty 🛍️</h4>
            <Link to="/homepage" className="btn btn-outline-primary mt-3">
              <i className="bi bi-arrow-left"></i> Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default ShowCart;
