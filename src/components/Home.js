import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';
import { toast } from 'react-toastify';
import './Home.css';
import { useSelector } from "react-redux";


 

const fadeImages = [
  { url: 'images/11.jpg', caption: 'Fresh Deals Everyday' },
  { url: 'images/22.jpg', caption: 'Quality Groceries at Best Prices' },
  { url: 'images/44.jpg', caption: 'Shop Fresh, Live Healthy' },
];

function Home() {
   const { user, isLoggedIn } = useSelector((state) => state.auth);
  const [prodsdata, setprodsdata] = useState([]);

  useEffect(() => {
    fetchlatestprods();
  }, []);

  async function fetchlatestprods() {
    try {
      const apiresp = await axios.get(`${process.env.REACT_APP_APIURL}/api/getlatestprods`);
      if (apiresp.data.success === 1) {
        setprodsdata(apiresp.data.pdata);
      } else if (apiresp.data.success === 0) {
        setprodsdata([]);
      } else {
        toast.error("Some error occurred, try again");
      }
    } catch (e) {
      toast.error("Error Occurred " + e.message);
    }
  }

  return (
    <>
      {/* Slideshow */}
      <div className="slide-container">
        <Fade duration={3000} pauseOnHover={false} arrows={false}>
          {fadeImages.map((fadeImage, index) => (
            <div key={index} className="slide-image-wrapper">
              <img src={fadeImage.url} alt="" className="slide-image" />
              <div className="slide-overlay">
                <h2>{fadeImage.caption}</h2>
              </div>
            </div>
          ))}
        </Fade>
      </div>
{isLoggedIn && user && (
  <div className="welcome-box bg-light py-2 text-center fw-bold fs-5">
    Welcome, {user.name || user.username} 👋
  </div>
)}

      {/* Products */}
      <section className="latest-products-section">
        <div className="container">
          {prodsdata.length > 0 ? (
            <>
              <h2 className="section-title">🛒 Latest Products</h2>
              <div className="products-grid">
                {prodsdata.map((data, i) => {

                  // 🔥 FIX MULTER MULTIPLE FILES → ALWAYS SHOW FIRST IMAGE
                  const firstImage = Array.isArray(data.picname)
                    ? data.picname[0]
                    : data.picname;

                  return (
                    <div key={i} className="product-card">
                      <Link to={`/details?id=${data._id}`}>
                        <img
                          className="product-image"
                          src={`uploads/${firstImage}`}
                          alt={data.prodname}
                        />
                        <div className="product-info">
                          <h3>{data.prodname}</h3>
                          <div className="product-rating">⭐⭐⭐⭐☆ (23)</div>

                          {data.price && (
                            <div className="product-price">₹{data.price}</div>
                          )}

                          <div className="product-meta">
                            500+ bought in past month
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <h2 className="no-products">No products found</h2>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
