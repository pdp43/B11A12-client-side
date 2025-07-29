import React, { useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import banner from '/images/banner.jpeg';
import { useNavigate } from 'react-router';

const Banner = () => {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [post, setPost] = useState([]);
  const [results, setresults] = useState([]);
   useEffect(() => {
    fetch('https://b11-a12-server.vercel.app/posts')
      .then(res => res.json())
      .then(data => setPost(data || []));
  }, []);

const handleSearch = (e) => {
  e.preventDefault();
  const trimmedSearch = search.trim().toLowerCase();
  if (!trimmedSearch) return;

  setQuery(trimmedSearch);

  const match = post.filter(
    (param) => param.selectedTag?.toLowerCase() === trimmedSearch
  );

  setresults(match);
};


    const navigate = useNavigate();
  const handleViewPost = (id) => {
    navigate(`/post/${id}`);
  };

  return (
    <>
      {/* Banner Section */}
      <div
        className="bg-cover bg-center min-h-screen flex flex-col justify-center items-center px-4 py-10 text-white"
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

          
        </div>
      </div>

      {/* Search Results Section */}
      {query && (
        <div className="bg-white w-full py-10 px-6 text-black">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Results for: <span className="text-primary">{query}</span>
          </h2>

          {results.length === 0 ? (
            <p className="text-center">No posts found with this tag.</p>
          ) : (
            <ul className="space-y-4 max-w-3xl mx-auto">
              {results?.map(post => (
                <li key={post._id} className="border p-4 rounded shadow">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.photo}
                      alt={post.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h3 className="font-bold">{post.title}</h3>
                      <p className="text-sm text-gray-600">
                        By {post.name} — {new Date(post.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm mt-2">{post.description}</p>
                  <div className="flex gap-2 mt-2 text-sm">
                    <span className="badge badge-outline bg-amber-400 text-primary"># {post.selectedTag}</span>
                    <button onClick={()=>handleViewPost(post._id)} className='btn-md p-1 text-white rounded-md bg-blue-600 hover:bg-blue-400 hover:cursor-pointer'>View Post</button>
                  </div>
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
