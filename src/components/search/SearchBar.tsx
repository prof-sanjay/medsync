import React, { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { debounce } from "lodash";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const performSearch = useCallback(
    debounce((q: string) => {
      // navigate to search page with query param
      router.push(`/portal/search?q=${encodeURIComponent(q)}`);
    }, 300),
    []
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length > 2) {
      performSearch(val.trim());
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <input
        type="text"
        placeholder="Search hospitals..."
        value={query}
        onChange={handleChange}
        className="w-full rounded-xl border border-gray-300 bg-white/70 backdrop-blur-md px-4 py-2 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
      />
    </div>
  );
}
