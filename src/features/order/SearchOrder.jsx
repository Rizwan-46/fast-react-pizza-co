import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchOrder() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="search order #"
        className="rounded-full px-4 py-2 text-sm placeholder:text-stone-500 bg-yellow-100 w-28 sm:w-64 focus:outline-none focus:ring focus:ring-yellow-200 focus:ring-opacity-50 sm:focus:w-72 transition-all duration-300"
      />
    </form>
  );
}
