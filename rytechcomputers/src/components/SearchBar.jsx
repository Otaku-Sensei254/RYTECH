import { SearchIcon } from './Icons.jsx'

export default function SearchBar({
  value = '',
  onSearch,
  onSubmit,
  placeholder = 'Search products...',
}) {
  const handleChange = (e) => {
    if (onSearch) onSearch(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSubmit) onSubmit(value)
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit} role="search">
      <input
        type="search"
        className="searchbar-input"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        aria-label="Search products"
      />
      <button type="submit" className="searchbar-icon-btn" aria-label="Search">
        <SearchIcon width={18} height={18} />
      </button>
    </form>
  )
}
