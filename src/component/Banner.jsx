import React, { useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import banner from '/images/banner.jpeg';

const Banner = () => {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [popularSearches, setPopularSearches] = useState([]);

  // Fetch popular search terms
  useEffect(() => {
    fetch('http://localhost:5000/popular-tags')
      .then(res => res.json())
      .then(data => setPopularSearches(data || []));
  }, []);

  // Fetch results
  const { data: results = [], } = useQuery({
    queryKey: ['searchResult', query],
    enabled: !!query,
    queryFn: async () => {
      const res = await fetch(`http://localhost:5000/search?tag=${query}`);
      return res.json();
    },
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setQuery(search.trim());
    }
  };

  const handleQuickSearch = (term) => {
    setSearch(term);
    setQuery(term);
  };

  return (
    <>
      {/* Banner Section */}
      <div
        className=" bg-cover bg-center min-h-screen flex flex-col justify-center items-center px-4 py-10 text-white"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold drop-shadow">Find Posts by Tag</h1>
          <form onSubmit={handleSearch} className="flex items-center gap-2 justify-center flex-wrap">
            <input
              type="text"
              placeholder="Search by tag..."
              className="input input-bordered w-64 md:w-80 text-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary"><FaSearch /></button>
          </form>

          {popularSearches.length > 0 && (
            <div className="mt-3 flex gap-2 flex-wrap justify-center">
              <span className="text-sm font-semibold">Popular:</span>
              {popularSearches.slice(0, 3).map((term, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickSearch(term)}
                  className="badge badge-secondary hover:badge-accent cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Search Result Section (Separate from banner) */}
      {query && (
        <div className="bg-white w-full py-10 px-6 text-black">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Results for: <span className="text-primary">{query}</span>
          </h2>
          {results.length === 0 ? (
            <p className="text-center">No posts found with this tag.</p>
          ) : (
            <ul className="space-y-4">
              {results.map(post => (
                <li key={post._id} className="border p-4 rounded shadow">
                  <h3 className="font-bold">{post.title}</h3>
                  <p className="text-sm text-gray-600">By {post.authorName}</p>
                  <p className="text-sm">Tags: <span className="badge badge-outline">{post.tag}</span></p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
};

export default Banner;
