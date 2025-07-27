import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import axios from 'axios';
import { format } from 'date-fns';

const MyProfile = () => {
  // Simulated user data (replace with actual Firebase/auth user)
  // const [user, setUser] = useState({
  //   name: 'Proyash Das',
  //   email: 'proyash@example.com',
  //   image: 'https://i.ibb.co/6v4bjyk/profile.png',
  //   isMember: true, // true = gold, false = bronze
  // });

  const [userInfo, setUserInfo] = useState()

  const { user } = use(AuthContext);
  useEffect(() => {
    fetch(`http://localhost:3000/users`)
      .then(res => res.json())
      .then(data => {
        const matched = data?.find(para => para.email === user?.email);
        setUserInfo(matched)
      })
  }, [user]);

  // Simulated post data (fetch 3 latest)
  const [recentPosts, setRecentPosts] = useState([]);

  useEffect(() => {
    // You would fetch real post data here
    axios.get(`http://localhost:3000/posts/mypost?email=${user.email}`)
      .then(res => setRecentPosts(res.data));
  }, [user]);

  return (
    <div className="max-w-4xl lg:min-w-2xl mx-auto p-6">
      {/* User Info */}
      <div className="flex items-center space-x-4 mb-6">
        <img src={user?.photoURL} alt="profile" className="w-24 h-24 rounded-full hover:scale-125 cursor-pointer" />
        <div>
          <h2 className="text-2xl font-bold text-primary">{user?.displayName}</h2>
          <p className="text-secondary">{user?.email}</p>

          {/* Badges */}
          <div className="flex space-x-2 mt-2">
            <div className="flex items-center space-x-1">
              <img
                src={
                  userInfo?.membership === 'yes'
                    ? 'https://cdn-icons-png.flaticon.com/512/2583/2583340.png' // gold badge icon
                    : 'https://cdn-icons-png.flaticon.com/512/2583/2583339.png' // bronze badge icon
                }
                alt="badge"
                className="w-6 h-6"
              />
              <span className="text-sm font-medium">
                {userInfo?.membership === 'yes' ? (
                  <button className='bg-amber-300 text-blue-900'>Gold Member</button>
                ) : (
                  <button className='bg-gray-400 text-primary'>Bronze Member</button>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className=''>
        <h3 className="text-xl font-semibold mb-2">Recent Posts</h3>
        <table className="w-full table-auto border shadow text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left text-primary">Title</th>
              <th className="p-2 text-left text-primary">Date</th>
              <th className="p-2 text-left text-primary">Votes</th>
            </tr>
          </thead>
          <tbody>
            {recentPosts.map((post) => (
              <tr key={post._id} className="border-t">
                <td className="p-2">{post.title}</td>
                <td className="p-2">
                  {format(new Date(post.createdAt), "dd/MM/yyyy")}
                </td>
                <td className="p-2">{post.upVote - post.downVote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProfile;
