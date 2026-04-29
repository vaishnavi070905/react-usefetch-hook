import { useState } from 'react'
import reactLogo from './assets/react.svg'
import useFetch from "./hooks/useFetch";

function App() {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-center font-bold mb-3">Products</h2>

      <div className="grid grid-cols-2 gap-3">
        {data.slice(0, 6).map((item) => (
          <div key={item.id} className="border p-2 rounded text-center">
          <img src={item.images[0]} className="h-32 w-full object-cover rounded" />
          <p className="text-sm mt-2">{item.title}</p>
          <p className="text-green-600">₹ {item.price}</p>
        </div>
        ))}
      </div>
    </div>
  );
}

export default App;