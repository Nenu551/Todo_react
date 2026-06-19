import React from 'react';

/**
 * SearchBar Component
 * Renders a real-time, case-insensitive search input with a clear button.
 * Styled with Tailwind CSS.
 * 
 * @param {string} searchQuery - The current text entered in the search field
 * @param {function} setSearchQuery - Callback to update search query in parent state
 */
const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative mb-6 w-[240px] max-w-full ml-auto mr-0">
      {/* Search Icon */}
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none w-[18px] h-[18px]"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      
      {/* Search Input Field */}
      <input
        type="text"
        className="w-full py-3 pl-10 pr-9 bg-white/4 border border-white/8 rounded-xl text-white text-[0.95rem] transition-all duration-300 focus:outline-none focus:border-brand-primary focus:bg-white/7 focus:shadow-[0_0_15px_rgba(157,78,221,0.4)]"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Clear Button (Visible only when text is present) */}
      {searchQuery && (
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none text-slate-500 cursor-pointer p-1 rounded-full flex items-center justify-center transition-all duration-300 hover:text-white hover:bg-white/8"
          onClick={() => setSearchQuery('')}
          title="Clear search"
          aria-label="Clear search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default SearchBar;
