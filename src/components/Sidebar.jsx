import React from 'react'

const Sidebar = () => {
  return (
    <div className="d-flex flex-column p-3 bg-light" style={{ width: '250px', minHeight: '100vh' }}>
      <h5 className="mb-3">Categories</h5>
      <ul className="nav flex-column">
        <li className="nav-item"><a className="nav-link" href="#">Fruits & Vegetables</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Dairy & Eggs</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Bakery</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Beverages</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Snacks</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Meat & Seafood</a></li>
      </ul>
    </div>
  )
}

export default Sidebar
