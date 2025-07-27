import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

const TagsSection = () => {
  const [selectedTag, setSelectedTag] = useState('');
  const [posts, setPosts] = useState([]);

  // Fetch available tags from your backend
  const { data: tags = [] } = useQuery({
    queryKey: ['tags'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5000/tags');
      return res.json();
    },
  });

  // Fetch posts when a tag is clicked
  useEffect(() => {
    if (selectedTag) {
      fetch(`http://localhost:5000/search?tag=${selectedTag}`)
        .then((res) => res.json())
        .then((data) => setPosts(data));
    } else {
      setPosts([]); // Clear posts if no tag selected
    }
  }, [selectedTag]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-primary">Browse by Tags</h2>
      {tags.length === 0 ? (
        <p>No tags available yet.</p>
      ) : (
        <div className="flex flex-wrap gap-3 mb-6">
          {tags.map((tag, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedTag(tag)}
              className={`badge badge-outline px-4 py-2 text-sm cursor-pointer ${
                selectedTag === tag ? 'badge-primary' : ''
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {selectedTag && (
        <div>
          <h3 className="text-xl font-medium mb-2">Posts tagged with “{selectedTag}”</h3>
          {posts.length === 0 ? (
            <p>No posts found for this tag.</p>
          ) : (
            <ul className="space-y-4 mt-4">
              {posts.map((post) => (
                <li key={post._id} className="border p-4 rounded-lg shadow">
                  <h4 className="font-bold">{post.title}</h4>
                  <p className="text-sm text-gray-600">By {post.authorName}</p>
                  <p className="text-sm">Tag: <span className="badge badge-secondary">{post.tag}</span></p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default TagsSection;
