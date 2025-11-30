import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import "./Products.css";

function Products() {
  const [prodsdata, setProdsdata] = useState([]);
  const [params] = useSearchParams();

  const catid = params.get("catid");
  const subcatid = params.get("subcatid");

  useEffect(() => {
    if (catid) fetchprods();
  }, [catid, subcatid]);

  async function fetchprods() {
    try {
      const query = subcatid
        ? `?catid=${catid}&subcatid=${subcatid}`
        : `?catid=${catid}`;

      const apiresp = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getprodsbycate${query}`
      );

      if (apiresp.data.success === 1) {
        setProdsdata(apiresp.data.pdata);
      } else {
        setProdsdata([]);
      }
    } catch (e) {
      toast.error("Error Occurred " + e.message);
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft">
            <li>
              <Link to="/">
                <span className="glyphicon glyphicon-home"></span> Home
              </Link>
            </li>
            <li className="active">Products</li>
          </ol>
        </div>
      </div>

      <div className="login">
        <div className="container">
          {prodsdata.length > 0 ? (
            <>
              <h2 className="mb-4">Products</h2>
              <div className="row">

                {prodsdata.map((data) => {

                  // ✔ ALWAYS show first image from array
                  const firstImage = Array.isArray(data.picname)
                    ? data.picname[0]
                    : data.picname;

                  const imageURL = firstImage
                    ?`/uploads/${firstImage}`
                    : "/images/no-image.png"; // fallback

                  return (
                    <div key={data._id} className="col-md-4 mb-4">
                      <Link
                        to={`/details?id=${data._id}`}
                        className="apple-prod-card"
                      >
                        <img
                          src={imageURL}
                          alt={data.prodname}
                          className="apple-prod-image"
                        />

                        <h3 className="apple-prod-name">{data.prodname}</h3>

                        <h4 className="apple-prod-price">
                          ₹{data.rate}
                          {data.discount > 0 && (
                            <span className="apple-prod-discount">
                              ({data.discount}% off)
                            </span>
                          )}
                        </h4>
                      </Link>
                    </div>
                  );
                })}

              </div>
            </>
          ) : (
            <h2 className="text-center py-5">No products found</h2>
          )}
        </div>
      </div>
    </>
  );
}

export default Products;
