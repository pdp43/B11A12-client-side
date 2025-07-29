import React, { useEffect, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import axios from 'axios';
import { useNavigate } from 'react-router';

const AllPosts = () => {
  const [sortBy, setSortBy] = useState('time');
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);

  const postsPerPage = 5;

  useEffect(() => {
    axios.get(`http://localhost:3000/posts`)
      .then(res => {
        setPosts(res?.data);
      });
  }, []);

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortBy === 'popularity') {
      return (b.upVote - b.downVote) - (a.upVote - a.downVote);
    } else {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  const paginatedPosts = sortedPosts.slice(
    (page - 1) * postsPerPage,
    page * postsPerPage
  );

  const totalPages = Math.ceil(posts.length / postsPerPage);

  const navigate = useNavigate();
  const handleReadmore = (id) => {
    navigate(`/post/${id}`);
  };

  return (
    <div className="bg-secondary bg-linear-to-bl from-amber-200 to-violet-300 ">
      <div className="max-w-5xl mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-primary">All Posts</h2>
          <button
            onClick={() =>
              setSortBy(sortBy === 'popularity' ? 'time' : 'popularity')
            }
            className="btn btn-outline btn-sm"
          >
            Sort by: {sortBy === 'popularity' ? 'Popularity' : 'Newest'}
          </button>
        </div>

        <div className="space-y-6">
          {
            paginatedPosts.length===0 && <div className="text-red-600 flex justify-center">**No post avilable**</div>
          }
          {paginatedPosts.map(post => (
            <div key={post._id} className="p-4 border shadow-sm bg-white rounded-2xl">
              <div className="flex items-center gap-3">
                <img
                  src={post.photo}
                  alt="author"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h3 className="font-semibold text-primary">{post.name}</h3>
                  <p className="text-sm text-gray-400">
                    {new Date(post.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <h2 className="text-lg font-bold mt-2 text-secondary">{post.title}</h2>
              <p className="text-sm text-gray-600">{post.description}</p>
              <p className="text-sm text-blue-600">#{post.selectedTag}</p>
              <div className="flex justify-between mt-3 text-sm text-gray-700">
                <span className='hover:cursor-pointer' onClick={() => handleReadmore(post._id)}>👍 {post.upVote} | 👎 {post.downVote}</span>
                <span>Total Votes: {post.upVote - post.downVote}</span>
                <span>💬 {post.commentsCount}</span>
                <button onClick={() => handleReadmore(post._id)} className='btn btn-md bg-blue-600 text-white'>Read Comments</button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 gap-4">
          <button
            className="btn btn-sm btn- bg-primary"
            disabled={page === 1}
            onClick={() => setPage(prev => prev - 1)}
          >
            Prev
          </button>
          <span className="px-4">Page {page}</span>
          <button
            className="btn btn-sm btn-outline bg-primary"
            disabled={page === totalPages}
            onClick={() => setPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllPosts;
