import { Link } from "react-router-dom";
import useCategories from "./useCategories";
import "./Categories.css";

export default function Categories() {
  const { categories, loading, error } = useCategories();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error occurred.</p>;

  return (
    <div className="apple-category-container">
      <h2 className="apple-category-title">Product Categories</h2>

      <div className="apple-category-grid">
        {categories.map((cat) => (
          <Link
            to={`/subcategories/${cat._id}`}
            key={cat._id}
            className="apple-category-card"
          >
            <img
              src={`/uploads/${cat.picname}`}
              alt={cat.catname}
              className="apple-category-image"
            />

            <h3 className="apple-category-name">{cat.catname}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
