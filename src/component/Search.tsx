"use client";

import React from "react";
import { SearchIcon } from "lucide-react"; // or your custom icon

type SearchProps = {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

const Search: React.FC<SearchProps> = ({
  placeholder = "Search",
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className={`flex rounded-full border-1 border-[#A1A1A1] relative items-center gap-2 ${className}`}>
      <SearchIcon className="text-gray-500 absolute left-3" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="border-none pl-12 py-2 focus:outline-none focus:ring-0 w-full max-w-md"
      />
    </div>
  );
};

export default Search;
