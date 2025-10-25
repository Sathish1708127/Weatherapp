import React from 'react'

export default function Search({ search, setSearch, handleSearch }) {
  return (
    <div>
      <input className="search-input" type="text" value={search} onChange={(event) => setSearch(event.target.value)}  placeholder="Enter City Name" />
      <button className='search-btn' onClick={handleSearch}>Search</button>
    </div>
  )
}
