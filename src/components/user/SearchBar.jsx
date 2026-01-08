function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full mb-4 p-2 border rounded"
    />
  );
}

export default SearchBar;
