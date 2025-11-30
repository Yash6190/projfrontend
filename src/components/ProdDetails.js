import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

function ProdDetails() {
  const [params] = useSearchParams();
  const pid = params.get("id");

  const navigate = useNavigate();
  const udata = useSelector((state) => state.auth.user); // Redux user

  const [pinfo, setPinfo] = useState({});
  const [remcost, setRemcost] = useState(null);
  const [qty, setQty] = useState("");
  const [availqty, setAvailQty] = useState([]);
  const [selectedImg, setSelectedImg] = useState(null); // Main image

  // Fetch product details
  async function fetchProduct() {
    try {
      const apiresp = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getproddetailsbyidnew?prodid=${pid}`
      );

      if (apiresp.data.success === 1) {
        setPinfo(apiresp.data.pdata);
      } else {
        toast.error("Product not found");
      }
    } catch (err) {
      toast.error("Error occurred: " + err.message);
    }
  }

  useEffect(() => {
    if (pid) fetchProduct();
  }, [pid]);

  // Process product info when loaded
  useEffect(() => {
    if (!pinfo) return;

    // Calculate discounted price
    if (pinfo?.rate && pinfo?.discount !== undefined) {
      setRemcost(pinfo.rate - (pinfo.rate * pinfo.discount) / 100);
    }

    // Handle image selection
    if (pinfo.picname) {
      const imgs = Array.isArray(pinfo.picname)
        ? pinfo.picname
        : [pinfo.picname];
      setSelectedImg(imgs[0]); // first image as main
    }

    // Generate quantity options
    const stock = pinfo.stock || 0;
    const maxQty = stock > 10 ? 10 : stock;

    const qtyList = [];
    for (let i = 1; i <= maxQty; i++) qtyList.push(i);

    setAvailQty(qtyList);
  }, [pinfo]);

  // Add to cart
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!udata) {
      toast.info("Please login to add items");
      navigate("/login");
      return;
    }

    const q = parseInt(qty, 10);
    if (!q) {
      toast.error("Please select a quantity");
      return;
    }

    const totalCost = remcost * q;

    const apidata = {
      pid,
      pname: pinfo.prodname,
      rate: remcost,
      qty: q,
      totalcost: totalCost,
      picname: selectedImg, // main selected image
      username: udata.username
    };

    try {
      const apiresp = await axios.post(
        `${process.env.REACT_APP_APIURL}/api/savetocart`,
        apidata,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        navigate("/showcart");
      } else {
        toast.error("Failed to add item");
      }
    } catch (err) {
      toast.error("Error occurred: " + err.message);
    }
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
              Product Details
            </li>
          </ol>
        </div>
      </nav>

      {/* Product Details */}
      <div className="container my-5">
        <div className="row g-4">

          {/* Image Gallery */}
          <div className="col-md-5 text-center">

            {/* Main Image */}
            <img
              src={`uploads/${selectedImg}`}
              alt={pinfo.prodname}
              className="img-fluid rounded shadow mb-3"
              style={{ maxHeight: "350px", objectFit: "contain" }}
            />

            {/* Thumbnails */}
            <div className="d-flex justify-content-center gap-2 flex-wrap">
              {(Array.isArray(pinfo.picname) ? pinfo.picname : [pinfo.picname])?.map((img, i) => (
                <img
                  key={i}
                  src={`uploads/${img}`}
                  onClick={() => setSelectedImg(img)}
                  className="img-thumbnail"
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover",
                    cursor: "pointer",
                    border: selectedImg === img ? "2px solid #007bff" : "1px solid #ccc",
                    padding: 2
                  }}
                  alt="thumbnail"
                />
              ))}
            </div>

          </div>

          {/* Product Info */}
          <div className="col-md-7">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h2 className="card-title mb-3">{pinfo.prodname}</h2>

                {/* Price */}
                {remcost !== null && (
                  <h4 className="text-success fw-bold">
                    ₹{remcost}/-
                    {pinfo.rate && (
                      <span className="text-muted fs-6 ms-2 text-decoration-line-through">
                        ₹{pinfo.rate}/-
                      </span>
                    )}
                  </h4>
                )}

                <p className="mt-3 text-muted">{pinfo.description}</p>

                {pinfo.stock > 0 ? (
                  <form className="mt-4" onSubmit={handleSubmit}>
                    <div className="row g-3 align-items-center">
                      <div className="col-auto">
                        <select
                          className="form-select"
                          value={qty}
                          required
                          onChange={(e) => setQty(e.target.value)}
                        >
                          <option value="">Choose Quantity</option>
                          {availqty.map((st, i) => (
                            <option key={i} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-auto">
                        <button
                          type="submit"
                          className="btn btn-primary px-4"
                          disabled={!qty}
                        >
                          <i className="bi bi-cart-plus"></i> Add to Cart
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <h5 className="text-danger mt-3">Out of stock</h5>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default ProdDetails;
