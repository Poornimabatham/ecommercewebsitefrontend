import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

const ProductPage = () => {
  const { categoryId } = useParams();

  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    weight: "",
    price: "",
    quantity: 0,
    expiry: "",
    image: null,
  });

  // ✅ FETCH PRODUCTS BY CATEGORY
  const fetchProducts = async () => {
    try {
      const res = await API.get(`/products/${categoryId}`);
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [categoryId]);

  // handle input
  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  // ✅ SUBMIT TO BACKEND
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("weight", form.weight);
      formData.append("price", form.price);
      formData.append("quantity", form.quantity);
      formData.append("expiry", form.expiry);
      formData.append("category", categoryId);
      formData.append("image", form.image);

      await API.post("/products", formData);

      setForm({
        title: "",
        weight: "",
        price: "",
        quantity: 0,
        expiry: "",
        image: null,
      });

      setShowForm(false);

      fetchProducts(); // 🔥 refresh list
    } catch (err) {
      console.log(err);
    }
  };

  // quantity controls (frontend only UI)
  const increaseQty = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item._id === id && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <div className="container mt-4">

      {/* ADD BUTTON */}
      <div className="d-flex justify-content-between mb-3">
        <h3>Products</h3>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add Product
        </button>
      </div>

      {/* MODAL */}
      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h4>Add Product</h4>

            <form onSubmit={handleSubmit}>
              <input name="title" className="form-control mb-2" placeholder="Title" value={form.title} onChange={handleChange} required />
              <input name="weight" className="form-control mb-2" placeholder="Weight" value={form.weight} onChange={handleChange} />
              <input name="price" type="number" className="form-control mb-2" placeholder="Price" value={form.price} onChange={handleChange} />
              <input name="quantity" type="number" className="form-control mb-2" value={form.quantity} onChange={handleChange} />
              <input name="expiry" type="date" className="form-control mb-2" value={form.expiry} onChange={handleChange} />
              <input type="file" name="image" className="form-control mb-3" onChange={handleChange} />

              <div className="d-flex gap-2">
                <button className="btn btn-success">Add</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CARDS */}
      <div className="row">
        {products.map((item) => (
          <div className="col-md-4 mb-3" key={item._id}>
            <div className="card p-3 shadow-sm">

              {/* ✅ IMAGE FROM BACKEND */}
              {item.image && (
                <img
                  src={`http://localhost:5000/${item.image}`}
                  alt="product"
                  style={{ height: "150px", objectFit: "cover" }}
                />
              )}

              <h5>{item.title}</h5>
              <p>Weight: {item.weight}</p>
              <p>Price: ₹{item.price}</p>
              <p>Expiry: {item.expiry?.substring(0, 10)}</p>

              <div className="d-flex gap-2">
                <button className="btn btn-danger btn-sm" onClick={() => decreaseQty(item._id)}>-</button>
                <span>{item.quantity}</span>
                <button className="btn btn-success btn-sm" onClick={() => increaseQty(item._id)}>+</button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "350px",
  },
};

export default ProductPage;