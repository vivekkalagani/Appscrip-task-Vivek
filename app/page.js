"use client";

import { useEffect, useState } from "react";
import Head from "next/head";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div>
      {/* SEO */}
      <Head>
        <title>Product Listing Page</title>
        <meta name="description" content="Browse products with filters" />
      </Head>

      {/* Header */}
      <header className="header">
        <h2 className="logo">Shop</h2>
        <nav>
          <span>Home</span>
          <span>Products</span>
        </nav>
      </header>

      <h1 className="title">Products</h1>

      <div className="container">
        {/* Sidebar */}
        <aside className="sidebar">
          <h2>Filters</h2>

          <p onClick={() => setCategory("all")}>All</p>
          <p onClick={() => setCategory("men's clothing")}>Men</p>
          <p onClick={() => setCategory("women's clothing")}>Women</p>
          <p onClick={() => setCategory("electronics")}>Electronics</p>
          <p onClick={() => setCategory("jewelery")}>Jewelery</p>
        </aside>

        {/* Product Grid */}
        <main className="grid">
          {filteredProducts.map((p) => (
            <div key={p.id} className="card">
              <img src={p.image} alt={p.title} />
              <h2>{p.title}</h2>
              <p>₹ {p.price}</p>
            </div>
          ))}
        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My Store. All rights reserved.</p>
      </footer>

      <style jsx>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        /* Header */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 30px;
          border-bottom: 1px solid #ddd;
          background: #fff;
        }

        .logo {
          font-weight: bold;
          font-size: 20px;
        }

        nav span {
          margin-left: 20px;
          cursor: pointer;
        }

        /* Title */
        .title {
          text-align: center;
          margin: 20px 0;
        }

        /* Layout */
        .container {
          display: flex;
        }

        .sidebar {
          width: 220px;
          padding: 20px;
          border-right: 1px solid #ccc;
        }

        .sidebar p {
          cursor: pointer;
          margin: 10px 0;
        }

        .sidebar p:hover {
          color: blue;
        }

        /* Grid */
        .grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          padding: 20px;
        }

        /* Card */
        .card {
          border: 1px solid #eee;
          padding: 15px;
          text-align: center;
          background: #fff;
          border-radius: 10px;
          transition: 0.3s;
        }

        .card:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        img {
          width: 100%;
          height: 200px;
          object-fit: contain;
        }

        h2 {
          font-size: 14px;
          margin: 10px 0;
        }

        p {
          font-weight: bold;
        }

        /* Footer */
        .footer {
          text-align: center;
          padding: 15px;
          border-top: 1px solid #ddd;
          margin-top: 20px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .container {
            flex-direction: column;
          }

          .sidebar {
            width: 100%;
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