import React from 'react'
import './SearchBar.css'

const SearchBar = ({ value, onChange }) => {
  return (
    <div className='SearchBar'>
      <input
        type="text"
        value={value}
        placeholder="메모, 항목, 금액 검색"
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" className="clear-btn" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </div>
  )
}

export default SearchBar
