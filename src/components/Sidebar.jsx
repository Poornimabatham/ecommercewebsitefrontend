import React, { useEffect, useState } from "react";
import API from "../api/axios";

const Sidebar = () => {
  const [navigationItems, setNavigationItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [categoryName, setCategoryName] = useState("");

  const fetchProductList = async () => {
 const response = await API.get('/categories');
console.log(response)

    const data = await response.json();
    setNavigationItems(data);
  };

  useEffect(() => {
    fetchProductList();
  }, []);

  const handleSubmit = async  (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/categories', categoryName);
       setCategoryName("");
      setShowForm(false)
    } catch (err) {
            setError(err.response?.data?.message || "Failed to add category");

     }
    setCategoryName("");
    setShowForm(false);
  };

  return (
    <div className="d-flex flex-column p-3 bg-light" style={{ width: "250px", minHeight: "100vh" }}>
      <div className="d-flex align-items-center">
        <h5 className="mb-3">Categories</h5>
        <div className="ms-3">
          <button
            className="btn btn-primary"
            style={{ padding: "5px", margin: "12px" }}
            onClick={() => setShowForm(true)}
          >
            Category add
          </button>
        </div>
      </div>

      <ul className="nav flex-column">
        {navigationItems.map((item) => (
          <li className="nav-item" key={item._id}>
            <a href="#" className="nav-link link-dark">{item.name}</a>
          </li>
        ))}
      </ul>

      {/* Modal Form */}
      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h5>Add Category</h5>
            <form onSubmit={handleSubmit}>
              <input
                className="form-control mb-3"
                placeholder="Category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
              />
              <div className="d-flex gap-2">
                <button className="btn btn-primary" type="submit">Add</button>
                <button className="btn btn-secondary" type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  overlay: { position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  modal: { background: "#fff", padding: "24px", borderRadius: "12px", width: "360px", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" },
};

export default Sidebar;
