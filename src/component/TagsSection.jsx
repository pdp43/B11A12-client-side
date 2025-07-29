import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

const TagsSection = () => {
  const [selectedTag, setSelectedTag] = useState('');
  const [posts, setPosts] = useState([]);

  // Fetch available tags from your backend
  const { data: tags = [] } = useQuery({
    queryKey: ['tags'],
    queryFn: async () => {
      const res = await fetch('https://b11-a12-server.vercel.app/tags');
      return res.json();
    },
  });

  // Fetch posts when a tag is clicked
  useEffect(() => {
    if (selectedTag) {
      fetch(`https://b11-a12-server.vercel.app/posts`)
        .then((res) => res.json())
        .then((data) => {
          const match = data?.filter((param) => param.selectedTag === selectedTag)
          setPosts(match)
        });
    } else {
      setPosts([]); // Clear posts if no tag selected
    }
  }, [selectedTag]);

  const navigate = useNavigate();
  const handleViewMore = (id) => {
    navigate(`/post/${id}`);
  };

    return (
      <div className="bg-linear-to-bl from-violet-300 to-amber-200">
        <div className="p-6 max-w-5xl mx-auto ">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Browse by Tags</h2>
          {tags?.length === 0 ? (
            <p>No tags available yet.</p>
          ) : (
            <div className="flex flex-wrap gap-3 mb-6">
              {tags?.map((tag) => (
                <button
                  key={tag?._id}
                  onClick={() => setSelectedTag(tag?.name)}
                  className={`badge badge-outline px-4 py-2 text-sm cursor-pointer text-secondary ${selectedTag === tag?.name ? 'badge-secondary' : ''
                    }`}
                >
                  #{tag?.name}
                </button>
              ))}
            </div>
          )}

          {selectedTag && (
            <div>
              <h3 className="text-xl font-medium mb-2 text-green-600">Posts tagged with “{selectedTag}”</h3>
              {posts.length === 0 ? (
                <p className='text-gray-600'>No posts found for this tag.</p>
              ) : (
                <ul className="space-y-4 mt-4">
                  {posts.map((post) => (
                    <li key={post._id} className="border p-4 rounded-lg shadow">
                      <h4 className="font-bold text-blue-500">{post.title}</h4>
                      <p className="text-sm text-gray-600">By {post.name}</p>
                      <p className="text-sm text-fuchsia-700">Tag: <span className="badge badge-secondary">{post.selectedTag}</span></p>
                      <button onClick={() => handleViewMore(post._id)} className='btn-md bg-blue-600 hover:bg-blue-400 text-white rounded-md p-1 hover:cursor-pointer mt-2'>View Post</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  export default TagsSection;
