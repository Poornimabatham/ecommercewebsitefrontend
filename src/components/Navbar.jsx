import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart,FaBell } from 'react-icons/fa';

const Navbar = () => {
  const { user , logout} = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <nav  className="navbar navbar-expand-lg navbar-light bg-light"
  style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">{user.name}</a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#">Dashbaord</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>
            
             <li className="nav-item">
              <a className="nav-link" href="#">Services</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="#">Contact Us</a>
            </li>
          </ul>
          

          <div className="d-flex align-items-center gap-3">
      
<span className="position-relative me-3" style={{ fontSize: '24px', cursor: 'pointer' }}>
  <FaShoppingCart />
  {cart.length > 0 && (
    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
      {cart.length}
    </span>
  )}
</span><span className="position-relative me-3" style={{ fontSize: '24px', cursor: 'pointer' }}>
  <FaBell />
  {cart.length > 0 && (
    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
      {cart.length}
    </span>
  )}
</span>

            <form className="d-flex">
              <input className="form-control me-2" type="search" placeholder="Search" />
              <button className="btn btn-outline-success" type="submit">Search</button>
            </form>
             <button className="btn btn-outline-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
