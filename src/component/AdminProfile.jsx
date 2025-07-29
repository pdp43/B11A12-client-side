import React, { use, useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AuthContext } from '../provider/AuthProvider';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminProfile = () => {
  const [userInfo, setUserInfo] = useState()
  const [postsInfo, setPostsInfo] = useState()
  const [commentsInfo, setCommnetsInfo] = useState()
  const [tags, setTags] = useState();

  const { user } = use(AuthContext);
  useEffect(() => {
    fetch(`https://b11-a12-server.vercel.app/users`)
      .then(res => res.json())
      .then(data => {
        const matched = data?.filter(para => para.role === 'user');
        setUserInfo(matched.length)
      })
    fetch(`https://b11-a12-server.vercel.app/posts`)
      .then(res => res.json())
      .then(data => {
        setPostsInfo(data?.length)
      })
    fetch(`https://b11-a12-server.vercel.app/comments`)
      .then(res => res.json())
      .then(data => {
        setCommnetsInfo(data?.length)
      })
    fetch(`https://b11-a12-server.vercel.app/tags`)
      .then(res => res.json())
      .then(data => {
        setTags(data)
      })
  }, [user]);
  const pieData = [
    { name: 'Posts', value: postsInfo },
    { name: 'Users', value: userInfo },
    { name: 'Comments', value: commentsInfo },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  
  const [newTag, setNewTag] = useState('');
  const handleAddTag = (e) => {
    e.preventDefault();
    const tagData = {
      name: newTag,
    };
    const response = axios.post("https://b11-a12-server.vercel.app/tags", tagData);
    console.log(response?.data)
    

    if (newTag.trim() !== '' && (!tags.some(tag => tag.name === newTag)) ) {
      setTags((prevTags) => [...prevTags,{ name: newTag }]);
      toast.success("Tags added successfully!");
      setNewTag('');
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Admin Info */}
      <div className="flex items-center gap-6 mb-10">
        <img src={user?.photoURL} alt="Admin" className="w-24 h-24 rounded-full border hover:scale-125 hover:cursor-pointer" />
        <div>
          <h2 className="text-2xl font-bold text-primary">{user?.displayName}</h2>
          <p className=" text-secondary">{user?.email}</p>
          <div className="mt-2 space-x-4">
            <span className="text-blue-600 font-semibold">Posts: {postsInfo}</span>
            <span className="text-yellow-600 font-semibold">Comments: {commentsInfo}</span>
            <span className=" text-green-600 font-semibold">Users: {userInfo}</span>
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="w-full lg:w-2xl h-80 mb-10">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Add Tags */}
      <div>
        <h3 className="text-xl font-semibold mb-4 text-primary">Add Tags</h3>
        <form onSubmit={handleAddTag} className="flex gap-4 items-center mb-4">
          <input
            type="text"
            placeholder="Enter new tag"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            className="border p-2 rounded w-64"
          />
          <button
            type="submit"
            className="bg-secondary text-white px-4 py-2 rounded hover:bg-primary hover:cursor-pointer"
          >
            Add Tag
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {tags?.map((tag) => (
            <span key={tag._id} className="bg-blue-300 px-3 py-1 rounded text-sm">
              {tag.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
