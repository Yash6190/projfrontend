import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import useCategories from "./useCategories";
import useSubCategories from "./useSubCategories";
import "./ManageProduct.css";

function ManageProduct() {
  const [catid, setCatid] = useState("");
  const [subcatid, setSubcatid] = useState("");
  const [pname, setPname] = useState("");
  const [rate, setRate] = useState("");
  const [dis, setDis] = useState("");
  const [stock, setStock] = useState("");
  const [feat, setFeat] = useState("no");
  const [descrip, setDescrip] = useState("");

  const [prodsdata, setProdsdata] = useState([]);
  const [picfile, setPicfile] = useState([]);

  const [editmode, setEditmode] = useState(false);
  const [editprodid, setEditprodid] = useState("");

  const fileInputRef = useRef(null);

  const { categories, fetchCategories } = useCategories();
  const { subcategories, fetchSubCategories } = useSubCategories(catid);

  // Load categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Load subcats + products when category changes
  useEffect(() => {
    if (catid) {
      fetchSubCategories();
      fetchProdsByCat();
    }
  }, [catid]);

  // Load products
  async function fetchProdsByCat() {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getprodsbycat?cid=${catid}`,
        { withCredentials: true }
      );
      setProdsdata(res.data.pdata || []);
    } catch (err) {
      toast.error(err.message);
    }
  }

  // Submit handler
  async function handleSubmit(e) {
    e.preventDefault();

    if (!pname || !rate || !stock || !catid) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      const formdata = new FormData();
      formdata.append("cid", catid);
      formdata.append("scid", subcatid);
      formdata.append("pname", pname);
      formdata.append("rate", rate);
      formdata.append("dis", dis);
      formdata.append("stock", stock);
      formdata.append("feat", feat);
      formdata.append("description", descrip);

      picfile.forEach((file) => formdata.append("pic", file));

      let url = "";
      let method = "";

      if (editmode) {
        url = `${process.env.REACT_APP_APIURL}/api/updateproduct/${editprodid}`;
        method = "put";
      } else {
        url = `${process.env.REACT_APP_APIURL}/api/saveproduct`;
        method = "post";
      }

      const res = await axios({
        method,
        url,
        data: formdata,
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success === 1) {
        toast.success(editmode ? "Product updated" : "Product added");
        clearFields();
        fetchProdsByCat();
      } else {
        toast.error(res.data.message || "Failed to save");
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  // Reset fields
  function clearFields() {
    setCatid("");
    setSubcatid("");
    setPname("");
    setRate("");
    setDis("");
    setStock("");
    setFeat("no");
    setDescrip("");
    setPicfile([]);

    if (fileInputRef.current) fileInputRef.current.value = "";

    setEditmode(false);
    setEditprodid("");
  }

  // EDIT
  function handleEdit(prod) {
    setEditmode(true);
    setEditprodid(prod._id);

    setCatid(prod.catid);
    setSubcatid(prod.subcatid || "");
    setPname(prod.prodname);
    setRate(prod.rate);
    setDis(prod.discount);
    setStock(prod.stock);
    setFeat(prod.featured);
    setDescrip(prod.description);

    setPicfile([]);
    if (fileInputRef.current) fileInputRef.current.value = "";

    fetchSubCategories();
  }

  // DELETE
  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) return;

    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_APIURL}/api/deleteproduct/${id}`,
        { withCredentials: true }
      );

      if (res.data.success === 1) {
        toast.success("Deleted");
        fetchProdsByCat();
      } else {
        toast.error("Delete failed");
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="container my-4">
      <h2>Manage Products</h2>

      <form onSubmit={handleSubmit} className="row g-3">
        {/* CATEGORY */}
        <div className="col-md-4">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={catid}
            onChange={(e) => setCatid(e.target.value)}
            required
          >
            <option value="">Choose</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.catname}
              </option>
            ))}
          </select>
        </div>

        {/* SUBCATEGORY */}
        <div className="col-md-4">
          <label className="form-label">Subcategory</label>
          <select
            className="form-select"
            value={subcatid}
            onChange={(e) => setSubcatid(e.target.value)}
          >
            <option value="">Choose</option>
            {subcategories.map((sc) => (
              <option key={sc._id} value={sc._id}>
                {sc.subcatname}
              </option>
            ))}
          </select>
        </div>

        {/* NAME */}
        <div className="col-md-4">
          <label className="form-label">Product Name</label>
          <input
            className="form-control"
            value={pname}
            onChange={(e) => setPname(e.target.value)}
            required
          />
        </div>

        {/* RATE */}
        <div className="col-md-4">
          <label className="form-label">Rate</label>
          <input
            type="number"
            className="form-control"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            required
          />
        </div>

        {/* DISCOUNT */}
        <div className="col-md-4">
          <label className="form-label">Discount %</label>
          <input
            type="number"
            className="form-control"
            value={dis}
            onChange={(e) => setDis(e.target.value)}
          />
        </div>

        {/* STOCK */}
        <div className="col-md-4">
          <label className="form-label">Stock</label>
          <input
            type="number"
            className="form-control"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>

        {/* FEATURED */}
        <div className="col-md-4">
          <label className="form-label">Featured</label> <br />
          <input
            type="radio"
            value="yes"
            checked={feat === "yes"}
            onChange={(e) => setFeat(e.target.value)}
          />{" "}
          Yes
          <input
            type="radio"
            value="no"
            checked={feat === "no"}
            onChange={(e) => setFeat(e.target.value)}
            className="ms-3"
          />{" "}
          No
        </div>

        {/* DESCRIPTION */}
        <div className="col-md-8">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            value={descrip}
            onChange={(e) => setDescrip(e.target.value)}
          ></textarea>
        </div>

        {/* IMAGES */}
        <div className="col-md-4">
          <label className="form-label">Images</label>
          <input
            type="file"
            multiple
            className="form-control"
            ref={fileInputRef}
            onChange={(e) => setPicfile([...e.target.files])}
          />
        </div>

        {/* BUTTONS */}
        <div className="col-12">
          <button type="submit" className={`btn ${editmode ? "btn-warning" : "btn-success"} me-2`}>
            {editmode ? "Update" : "Add"}
          </button>

          {editmode && (
            <button type="button" className="btn btn-secondary" onClick={clearFields}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* TABLE */}
      {prodsdata.length > 0 && (
        <table className="table mt-4">
          <thead>
            <tr>
              <th>Pic</th>
              <th>Name</th>
              <th>Rate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {prodsdata.map((prod) => (
              <tr key={prod._id}>
                <td>
                 <img 
  src={`uploads/${prod.picname[0]}`} 
  height="70" 
  alt="pic" 
/>

                </td>
                <td>{prod.prodname}</td>
                <td>₹{prod.rate}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(prod)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(prod._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ManageProduct;
