import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function App(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ axios.get('/api/transactions/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (
    <div style={{fontFamily:'Arial, sans-serif',padding:20}}>
      <h1>SMS - Stock Management</h1>
      <section>
        <h2>Products</h2>
        <ul>
          {products.map(p=> <li key={p._id}>{p.sku} — {p.name} — Qty: {p.quantity}</li>)}
        </ul>
      </section>
    </div>
  )
}
