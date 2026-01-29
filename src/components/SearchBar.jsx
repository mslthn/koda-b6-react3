function SearchBar({ searchQuery, onSearch, onSearchSubmit }) {
  const handleChange = (e) => {
    onSearch(e.target.value)
  }

  const handleSearchClick = () => {
    if (onSearchSubmit) {
      onSearchSubmit()
    }
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Search character by name..."
        value={searchQuery}
        onChange={handleChange}
        className="h-12 w-80 border-1 border-gray-200 bg-gray-700 rounded-xl px-5 text-gray-200"
      />
      <button onClick={handleSearchClick} className="h-12 px-6 bg-gray-600 hover:bg-gray-700 text-white rounded-xl">
        Search
      </button>
    </div>
  )
}

export default SearchBar
