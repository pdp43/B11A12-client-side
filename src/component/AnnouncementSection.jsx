import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { MdNotificationsActive } from 'react-icons/md';


const AnnouncementSection = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
        axios.get(`https://b11-a12-server.vercel.app/announce`)
      .then(res => {
        setAnnouncements(res?.data)
      });
  }, []);

  if (announcements.length === 0) return null;

  return (
    <div className="bg-linear-to-bl from-blue-400 to-violet-300 py-8">
    <div className="bg-gray-50 shadow-md rounded-lg p-6 max-w-4xl mx-auto mt-8 border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-primary">📣 Announcements</h2>
        <div className="indicator">
          <MdNotificationsActive className="text-3xl text-warning" />
          <span className="badge badge-sm indicator-item">{announcements.length}</span>
        </div>
      </div>

      <ul className="space-y-4">
        {announcements.map((item) => (
          <li key={item._id} className="border-l-4 border-primary pl-4">
            <h3 className="font-bold text-lg text-secondary">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
};

export default AnnouncementSection;
