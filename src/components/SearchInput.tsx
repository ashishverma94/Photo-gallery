import { type ChangeEvent } from "react";
import SearchIcon from "./icons/Search";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="mb-6 flex justify-center">
      <div className="relative w-full max-w-md">
        <SearchIcon />
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Search photos by author..."
          className=" w-full pl-10 pr-4 py-3 rounded-full border border-gray-300 bg-white shadow-sm focus:outline-none focus:border-blue-500 transition"
        />
      </div>
    </div>
  );
}
