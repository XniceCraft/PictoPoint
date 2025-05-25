import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

const SearchBar = ({ value, onChange, clearSearch }) => {
  return (
    <div className="w-80 flex items-center px-4 bg-gray-50 rounded-md shadow">
      <input
        type="text"
        placeholder="Cari menu favoritmu"
        className="w-full text-xs bg-transparent py-3 outline-none"
        value={value}
        onChange={onChange}
      />

      {value && (
        <IoMdClose
          className="text-xl text-slate-400 cursor-pointer hover:text-black mr-3"
          onClick={clearSearch}
        />
      )}
      <FaMagnifyingGlass
        className="text-slate-400 cursor-pointer hover:text-black"
      /> 
    </div>
  );
};

export default SearchBar;
