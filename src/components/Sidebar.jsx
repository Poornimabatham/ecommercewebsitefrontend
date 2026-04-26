import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [categories, setCategories] = useState([]); // ✅ array for list
  const [categoryName, setCategoryName] = useState(""); // ✅ string for input
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  // ✅ Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data); // must be array
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ✅ Add category
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/categories", { name: categoryName }); // correct payload

      setCategoryName("");
      setShowForm(false);
      setError("");

      fetchCategories(); // refresh list
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add category");
    }
  };

  return (
    <div
      className="d-flex flex-column p-3 "
     
  style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)",width: "250px", minHeight: "100vh" }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center">
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setShowForm(true)}
        >
          + Add Categories
        </button>
      </div>

      {/* Category List */}
      <ul className="nav flex-column mt-3">
        {Array.isArray(categories) && categories.length > 0 ? (
          categories.map((item) => (
            <li
              className="nav-item"
              key={item._id}
              style={{ display: "flex", alignItems: "center" }}
            >
              <span className="nav-link" style={{ color: "black" }}>
                {item.name}
              </span>
              <span
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/products/${item._id}`)}
              >
                ➜
              </span>
            </li>
          ))
        ) : (
          <p>No categories found</p>
        )}
      </ul>

      {/* Modal */}
      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h5>Add Category</h5>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit}>
              <input
                className="form-control mb-3"
                placeholder="Category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
              />

              <div className="d-flex gap-2">
                <button className="btn btn-primary" type="submit">
                  Add
                </button>

                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// styles
const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "350px",
  },
};

export default Sidebar;
