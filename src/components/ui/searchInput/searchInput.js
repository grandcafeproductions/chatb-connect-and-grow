import React, { useState } from "react";
import { Search } from "lucide-react";

const SearchInput = ({
  onSearch,
  placeholder = "Search...",
  initialValue = "",
  className = "",
  delay = 300,
  ...props
}) => {
  const [value, setValue] = useState(initialValue);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    onSearch(newValue);

    // if (typeof window !== "undefined") {
    //   const timeoutId = window.setTimeout(() => {
    //     onSearch(newValue);
    //   }, delay);

    //   return () => window.clearTimeout(timeoutId);
    // }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <Search className="h-4 w-4 text-gray-400 dark:text-gray-500" />
      </div>
      <input
        type="search"
        className="
      w-full py-2 pl-10 pr-4 text-sm 
      text-gray-900 dark:text-gray-100 
      border border-gray-300 dark:border-gray-600 rounded-md 
      bg-white dark:bg-gray-800
      focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent
      placeholder-gray-500 dark:placeholder-gray-400
    "
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
};

export default SearchInput;
