import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import useCategories from "./useCategories";
import useSubCategories from "./useSubCategories";

function ManageCategory() {
  // -------- Category States --------
  const [cname, setcname] = useState("");
  const [catid, setcatid] = useState(null);
  const [catImgName, setCatImgName] = useState("");
  const [catPicFile, setCatPicFile] = useState(null);
  const [catEditMode, setCatEditMode] = useState(false);

  // Hooks
  const { categories = [], loading, error, fetchCategories } = useCategories();
  const [selectedCatForSub, setSelectedCatForSub] = useState("");
  const { subcategories = [], fetchSubCategories } = useSubCategories(selectedCatForSub);

  // -------- Subcategory States --------
  const [scname, setscname] = useState("");
  const [subcatid, setsubcatid] = useState(null);
  const [subCatImgName, setSubCatImgName] = useState("");
  const [subCatPicFile, setSubCatPicFile] = useState(null);
  const [subCatEditMode, setSubCatEditMode] = useState(false);

  // Fetch subcategories when category changes
  useEffect(() => {
    if (selectedCatForSub) {
      fetchSubCategories();
    }
  }, [selectedCatForSub, fetchSubCategories]);

  // ======== CATEGORY CRUD ========

  async function handleCatSubmit(e) {
    e.preventDefault();

    if (!cname.trim()) {
      return toast.error("Category name is required");
    }

    try {
      const formData = new FormData();
      formData.append("catname", cname.trim());

      if (catEditMode) {
        formData.append("cid", catid);
        formData.append("oldpicname", catImgName || "defaultpic.jpg");
      }

      if (catPicFile) {
        formData.append("pic", catPicFile);
      }

      let res;
      if (catEditMode) {
        res = await axios.put(
          `${process.env.REACT_APP_APIURL}/api/updatecategory`,
          formData
        );
      } else {
        res = await axios.post(
          `${process.env.REACT_APP_APIURL}/api/savecategory`,
          formData
        );
      }

      if (res.data.success === 1) {
        toast.success(catEditMode ? "Category updated" : "Category added");
        await fetchCategories();
        handleCatCancel();
      } else {
        toast.error(res.data.message || "Category action failed");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error: " + err.message);
    }
  }

  function handleCatUpdate(info) {
    setCatEditMode(true);
    setcname(info.catname);
    setcatid(info._id);
    setCatImgName(info.picname || "");
    setCatPicFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCatCancel() {
    setCatEditMode(false);
    setcname("");
    setcatid(null);
    setCatImgName("");
    setCatPicFile(null);
  }

  async function handleCatDelete(id) {
    if (!window.confirm("Delete this category?")) return;

    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_APIURL}/api/deletecategory/${id}`
      );

      if (res.data.success === 1) {
        toast.success("Category deleted");
        await fetchCategories();

        if (selectedCatForSub === id) {
          setSelectedCatForSub("");
        }
      } else {
        toast.error(res.data.message || "Not deleted");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error: " + err.message);
    }
  }

  // ======== SUBCATEGORY CRUD ========

  async function handleSubCatSubmit(e) {
    e.preventDefault();

    if (!selectedCatForSub) {
      return toast.error("Select a parent category");
    }

    if (!scname.trim()) {
      return toast.error("Subcategory name is required");
    }

    try {
      const formData = new FormData();
      formData.append("catid", selectedCatForSub);
      formData.append("subcatname", scname.trim());

      if (subCatEditMode) {
        formData.append("sid", subcatid);
        formData.append("oldpicname", subCatImgName || "defaultpic.jpg");
      }

      if (subCatPicFile) {
        formData.append("pic", subCatPicFile);
      }

      let res;
      if (subCatEditMode) {
        res = await axios.put(
          `${process.env.REACT_APP_APIURL}/api/updatesubcategory`,
          formData
        );
      } else {
        res = await axios.post(
          `${process.env.REACT_APP_APIURL}/api/savesubcategory`,
          formData
        );
      }

      if (res.data.success === 1) {
        toast.success(subCatEditMode ? "Subcategory updated" : "Subcategory added");
        await fetchSubCategories();
        handleSubCatCancel();
      } else {
        toast.error(res.data.message || "Subcategory action failed");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error: " + err.message);
    }
  }

  function handleSubCatUpdate(info) {
    setSubCatEditMode(true);
    setscname(info.subcatname);
    setsubcatid(info._id);
    setSubCatImgName(info.picname || "");
    setSubCatPicFile(null);
  }

  function handleSubCatCancel() {
    setSubCatEditMode(false);
    setscname("");
    setsubcatid(null);
    setSubCatImgName("");
    setSubCatPicFile(null);
  }

  async function handleSubCatDelete(id) {
    if (!window.confirm("Delete this subcategory?")) return;

    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_APIURL}/api/delsubcategory/${id}`
      );

      if (res.data.success === 1) {
        toast.success("Subcategory deleted");
        await fetchSubCategories();
      } else {
        toast.error(res.data.message || "Not deleted");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error: " + err.message);
    }
  }

  // ======== UI ========
  return (
    <>
      <div className="breadcrumbs py-3 bg-light border-bottom">
        <div className="container">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/adminhome">Admin Home</Link>
            </li>
            <li className="breadcrumb-item active">
              Manage Category & Subcategory
            </li>
          </ol>
        </div>
      </div>

      <div className="container my-5">

        {/* CATEGORY FORM */}
        <h2 className="mb-4 text-primary fw-bold">
          {catEditMode ? "Edit Category" : "Add Category"}
        </h2>

        <div className="card shadow-sm p-4 mb-5">
          <form onSubmit={handleCatSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Category Name</label>
              <input
                type="text"
                required
                className="form-control"
                value={cname}
                onChange={(e) => setcname(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Image</label>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={(e) => setCatPicFile(e.target.files[0])}
              />
            </div>

            {catEditMode && catImgName && (
              <div className="col-12">
                <img
                  src={`/uploads/${catImgName}`}
                  alt="Category"
                  style={{ maxHeight: 100 }}
                />
              </div>
            )}

            <div className="col-12">
              {catEditMode ? (
                <>
                  <button type="submit" className="btn btn-primary me-3">
                    Update
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={handleCatCancel}>
                    Cancel
                  </button>
                </>
              ) : (
                <button type="submit" className="btn btn-success">Add</button>
              )}
            </div>
          </form>
        </div>

        {/* CATEGORY LIST */}
        {categories.length > 0 && (
          <div className="mb-5">
            <h3>Categories</h3>

            <table className="table table-bordered">
              <thead className="table-primary">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Update</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((c) => (
                  <tr key={c._id}>
                    <td><img src={`uploads/${c.picname}`} style={{ maxHeight: 75 }} /></td>
                    <td>{c.catname}</td>

                    <td>
                      <button onClick={() => handleCatUpdate(c)} className="btn btn-sm btn-outline-primary">
                        Update
                      </button>
                    </td>

                    <td>
                      <button onClick={() => handleCatDelete(c._id)} className="btn btn-sm btn-outline-danger">
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* SUBCATEGORY FORM */}
        <h2 className="mb-4 text-secondary fw-bold">
          {subCatEditMode ? "Edit Subcategory" : "Add Subcategory"}
        </h2>

        <div className="card shadow-sm p-4 mb-5">
          <form onSubmit={handleSubCatSubmit} className="row g-3">

            <div className="col-md-4">
              <label className="form-label">Parent Category</label>
              <select
                className="form-select"
                value={selectedCatForSub}
                onChange={(e) => setSelectedCatForSub(e.target.value)}
              >
                <option value="">-- Select Category --</option>

                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.catname}
                  </option>
                ))}

              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Subcategory Name</label>
              <input
                type="text"
                required
                className="form-control"
                value={scname}
                onChange={(e) => setscname(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Image</label>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={(e) => setSubCatPicFile(e.target.files[0])}
              />
            </div>

            {subCatEditMode && subCatImgName && (
              <div className="col-12">
                <img
                  src={`/uploads/${subCatImgName}`}
                  style={{ maxHeight: 100 }}
                />
              </div>
            )}

            <div className="col-12">
              {subCatEditMode ? (
                <>
                  <button type="submit" className="btn btn-primary me-3">Update</button>
                  <button type="button" className="btn btn-secondary" onClick={handleSubCatCancel}>
                    Cancel
                  </button>
                </>
              ) : (
                <button type="submit" className="btn btn-success">Add</button>
              )}
            </div>

          </form>
        </div>

        {/* SUBCATEGORY LIST */}
        {subcategories.length > 0 && (
          <div>
            <h3>Subcategories</h3>

            <table className="table table-bordered">
              <thead className="table-secondary">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Update</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {subcategories.map((sc) => (
                  <tr key={sc._id}>
                    <td><img src={`uploads/${sc.picname}`} style={{ maxHeight: 75 }} /></td>

                    <td>{sc.subcatname}</td>

                    <td>
                      <button onClick={() => handleSubCatUpdate(sc)} className="btn btn-sm btn-outline-primary">
                        Update
                      </button>
                    </td>

                    <td>
                      <button onClick={() => handleSubCatDelete(sc._id)} className="btn btn-sm btn-outline-danger">
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </>
  );
}

export default ManageCategory;
