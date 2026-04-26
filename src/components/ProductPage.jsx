import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import '../style/product.css';

const ProductPage = () => {
  const { categoryId } = useParams();
  const { cart, toggleCart } = useCart();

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

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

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
      setForm({ title: "", weight: "", price: "", quantity: 0, expiry: "", image: null });
      setShowForm(false);
      fetchProducts();
        // Display the toast message
      toast.success(`Product added to category`, {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      draggable: true,
      theme: "light",
    });

    } catch (err) {
      console.log(err);
    }
  };

  return (
    
    <div className="container mt-4"  >
      <div className="d-flex justify-content-between mb-3">
        <h3>Products</h3>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Add Product
        </button>
      </div>

      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h4>Add Product</h4>
            <form onSubmit={handleSubmit}>
              <input name="title" className="form-control mb-2" placeholder="Title" value={form.title} onChange={handleChange} required />
              <input name="weight" className="form-control mb-2" placeholder="Weight" value={form.weight} onChange={handleChange} />
              <input name="price" type="number" className="form-control mb-2" placeholder="Price" value={form.price} onChange={handleChange} />
              <input name="quantity" type="number" className="form-control mb-2" placeholder="Quantity" value={form.quantity} onChange={handleChange} />
              <input name="expiry" type="date" className="form-control mb-2" value={form.expiry} onChange={handleChange} />
              <input type="file" name="image" className="form-control mb-3" onChange={handleChange} />
              <div className="d-flex gap-2">
                <button className="btn btn-success" type="submit">Add</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
 
      <div className="row shadow-sm"
  style={{
  
    borderRadius: "10px",
    padding: "25px",
    margin: "33px",
    minHeight: "500px", // ✅ fixed
  }}
> 
        {products.map((item) => (
  <div className="col-md-4 mb-3" key={item._id} >
    <div className="card p-3 shadow-sm d-flex flex-row align-items-center justify-content-between"  style={{
  borderLeft: "3px solid  #A18CD1",
    borderRadius: "10px"
    , // ✅ fixed
  }}>

      {/* LEFT SIDE (Content) */}
      <div style={{ flex: 1 }}>
        <h5>{item.title}</h5>
        <p className="mb-1" style={{ fontWeight: "medium" }}>Weight: {item.weight}</p>
        <p className="mb-1">Price: ₹{item.price}</p>
                <span className="mb-1">Expiry: {item.expiry?.substring(0, 10)}</span>
                <p>Rating:⭐⭐⭐⭐☆</p>

        <div className="form-check mt-2">
          <input
            className="form-check-input"
            type="checkbox"
            id={`check-${item._id}`}
            checked={!!cart.find((p) => p._id === item._id)}
            onChange={() => toggleCart(item)}
          />
          <label className="form-check-label" htmlFor={`check-${item._id}`}>
            Select
          </label>
        </div>
      </div>

      {/* RIGHT SIDE (Image) */}
      {item.image && (
        <img
          src={item.image}
          alt="product"
          style={{
            width: "120px",
            height: "120px",
            objectFit: "cover",
            borderRadius: "10px",
            marginLeft: "15px",
          }}
        />
      )}

    </div>
  </div>
))}
      </div>

    </div>
  );
};

const styles = {
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1050 },
  modal: { background: "#fff", padding: "20px", borderRadius: "10px", width: "350px" },
};


export default ProductPage;
