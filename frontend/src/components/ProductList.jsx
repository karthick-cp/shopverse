import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductList({ search }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const url = search ? `http://localhost:5000/api/products?q=${encodeURIComponent(search)}` : "http://localhost:5000/api/products";
      const res = await axios.get(url, { timeout: 20000 });
      setProducts(res.data || []);
    } catch (err) {
      console.error("FE Error:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [search]);

  return (
    <div className="product-section">
      <div className="product-title">Products</div>

      {loading ? (
        <div style={{ display: "flex", gap: 16 }}>
          <div className="shimmer" />
          <div className="shimmer" />
          <div className="shimmer" />
        </div>
      ) : (
        <div className="grid">
          {products.map(p => (
            <div key={p._id} className="card">
              <div className="img-wrap">
                {p.image ? (
                  <img
                    className="card-img"
                    src={`http://localhost:5000/api/images/proxy?url=${encodeURIComponent(p.image)}`}
                    alt={p.name}
                    loading="lazy"
                  />
                ) : (
                  <div style={{color:"#aaa"}}>no image</div>
                )}
              </div>

              <div className="card-title">{p.name}</div>
              <div className="card-brand">{p.brand}</div>
              <div className="card-price">₹{p.price}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
