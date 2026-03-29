"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  if (products.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  let filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <div>
      {/* HEADER */}
      <header className="header">
        <h2>Shop</h2>

        <input placeholder="Search products..." className="search" />

        <div className="icons">
          <span>❤️</span>
          <span>🛒</span>
        </div>
      </header>

      {/* TOP BAR */}
      <div className="topbar">
        <p>Showing {filtered.length} products</p>

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
      </div>

      <div className="container">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h3>Filters</h3>

          <p onClick={() => setCategory("all")}>All</p>
          <p onClick={() => setCategory("men's clothing")}>Men</p>
          <p onClick={() => setCategory("women's clothing")}>Women</p>
          <p onClick={() => setCategory("electronics")}>Electronics</p>
          <p onClick={() => setCategory("jewelery")}>Jewelery</p>
        </aside>

        {/* GRID */}
        <main className="grid">
          {filtered.map((p) => (
            <div key={p.id} className="card">
              <img src={p.image} />

              <h4>{p.title}</h4>

              <p className="rating">⭐ {p.rating.rate}</p>

              <p className="price">₹ {p.price.toFixed(2)}</p>

              <button>Add to Cart</button>
            </div>
          ))}
        </main>
      </div>

      <style jsx>{`
        body {
          font-family: Arial;
          margin: 0;
          background: #f5f5f5;
        }

        /* HEADER */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 30px;
          background: white;
          border-bottom: 1px solid #ddd;
        }

        .search {
          width: 300px;
          padding: 8px;
        }

        .icons span {
          margin-left: 15px;
          cursor: pointer;
        }

        /* TOPBAR */
        .topbar {
          display: flex;
          justify-content: space-between;
          padding: 10px 30px;
          background: white;
        }

        /* LAYOUT */
        .container {
          display: flex;
        }

        .sidebar {
          width: 220px;
          background: white;
          padding: 20px;
        }

        .sidebar p {
          cursor: pointer;
          margin: 10px 0;
        }

        .grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          padding: 20px;
        }

        /* CARD */
        .card {
          background: white;
          padding: 15px;
          border-radius: 10px;
          text-align: center;
        }

        img {
          width: 100%;
          height: 180px;
          object-fit: contain;
        }

        .rating {
          color: orange;
        }

        .price {
          font-weight: bold;
        }

        button {
          margin-top: 10px;
          padding: 8px;
          background: black;
          color: white;
          border: none;
        }

        @media (max-width: 768px) {
          .container {
            flex-direction: column;
          }

          .grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
