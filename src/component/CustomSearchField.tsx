import { CiSearch } from "react-icons/ci";

const CustomSearchField = () => {
  // handle change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e?.target?.value);
  };

  // search api call
  const handleClick = () => {
    console.log("api call");
  };

  return (
    <div className="border border-1-blue-900 px-2 py-[3px] rounded bg-red-100">
      <input
        onChange={(e) => handleChange(e)}
        className="border-0 outline-none focus:ring-0 active:border-0"
        type="text"
        placeholder="Search..."
      />
      <button onClick={handleClick}>
        <CiSearch />
      </button>
    </div>
  );
};

export default CustomSearchField;
