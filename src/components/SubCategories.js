import { Link, useParams } from "react-router-dom";
import useCategories from "./useCategories";
import useSubCategories from "./useSubCategories";
import "./SubCategories.css";

function SubCategories() {
  const { catid } = useParams();
  const { categories, loading: catLoading, error: catError } = useCategories();
  const { subcategories = [], loading: subLoading, error: subError } = useSubCategories(catid);

  if (catLoading || subLoading) return <p>Loading...</p>;
  if (catError) return <p>Error loading categories.</p>;
  if (subError) return <p>Error loading subcategories.</p>;

  const selectedCategory = categories.find(cat => cat._id === catid);

  return (
    <div className="apple-subcat-container">
      <h2 className="apple-subcat-title">
        {selectedCategory ? selectedCategory.catname.toUpperCase() : "SUBCATEGORIES"}
      </h2>



      <div className="apple-subcat-grid">
        {subcategories.map((sub) => (
          <Link
            key={sub._id}
            to={`/products?catid=${catid}&subcatid=${sub._id}`}
            className="apple-subcat-card"
          >
            <img
              src={`/uploads/${sub.picname}`}
              alt={sub.subcatname}
              className="apple-subcat-image"
            />

            <h3 className="apple-subcat-name">{sub.subcatname}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SubCategories;
