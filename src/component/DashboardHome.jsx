import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { FaCrown, FaRegComments, FaRegNewspaper, FaArrowRight } from 'react-icons/fa';
import { MdWavingHand } from 'react-icons/md';
import { AuthContext } from '../provider/AuthProvider';

const DashboardHome = () => {
  const { user } = useContext(AuthContext);
  const [postCount, setPostCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [isGoldMember, setIsGoldMember] = useState(false);
//   const [lastActivity, setLastActivity] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

        fetch(`http://localhost:3000/users`)
      .then(res => res.json())
      .then(data => {
        const matched = data?.find(para => para.email === user?.email);
        if(matched.membership==='yes'){
        setIsGoldMember(true)
        }
      })
    fetch(`http://localhost:3000/posts`)
      .then(res => res.json())
      .then(data => {
        const matched = data?.filter(para => para.email === user?.email);
        setPostCount(matched.length)
      })

    // Get number of comments
    axios.get(`http://localhost:3000/comments`)
      .then(res => {
        const matched = res?.data?.filter(para => para.email === user?.email);
        setCommentCount(matched.length)
      });

  }, [user]);

  const handleBecomeMember = () => {
    navigate('/membership');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Message */}
      <div className="text-2xl font-semibold flex items-center gap-2">
        <MdWavingHand className="text-yellow-500 text-3xl" />
        Welcome back, <span className="text-blue-600">{user?.displayName || user?.email}</span>!
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-blue-100 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-gray-600">Total Posts</p>
            <h2 className="text-xl font-bold text-primary">{postCount}</h2>
          </div>
          <FaRegNewspaper className="text-4xl text-blue-600" />
        </div>

        <div className="bg-green-100 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-gray-600">Total Comments</p>
            <h2 className="text-xl font-bold text-primary">{commentCount}</h2>
          </div>
          <FaRegComments className="text-4xl text-green-600" />
        </div>
      </div>

      {/* Membership Section */}
      <div className="bg-yellow-50 p-4 rounded-xl">
        {!isGoldMember ? (
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-yellow-700">You are not a Gold Member</h2>
              <p className="text-sm text-gray-700">Upgrade to unlock exclusive features.</p>
            </div>
            <button
              onClick={handleBecomeMember}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 flex items-center gap-2"
            >
              Become a Member <FaArrowRight />
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-yellow-700 font-semibold">
              <FaCrown className="text-3xl" />
              Congratulations! You are a Gold Member.
            </div>
            <div className="text-sm text-gray-700 text-right">
              <p>✅ Unlimited post creation</p>
              <p>✅ Badge & priority support</p>
              <p>✅ Highlighted profile</p>
            </div>
          </div>
        )}
      </div>

      {/* Last Activity */}
      {/* <div className="text-sm text-gray-600 italic">
        Last Activity: {lastActivity ? new Date(lastActivity).toLocaleString() : 'No recent activity'}
      </div> */}
    </div>
  );
};

export default DashboardHome;
