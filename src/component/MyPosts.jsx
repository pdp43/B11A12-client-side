import React, { use, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { format } from "date-fns";
import Swal from 'sweetalert2';
import axios from 'axios';


const MyPosts = () => {
  const [myPosts, setMyPosts] = useState([]);
  const {user} = use(AuthContext);
  const navigate = useNavigate();
  //const userEmail = "user@example.com"; // Replace with actual logged-in user's email

  useEffect(() => {
        fetch(`https://b11-a12-server.vercel.app/posts`)
      .then(res => res.json())
      .then(data => {
        const matched = data?.filter(para => para.email === user.email);
        setMyPosts(matched)
      })    
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your post has been deleted.",
      icon: "success"
    });
    const res =  axios.delete(`https://b11-a12-server.vercel.app/posts/${id}`);
    console.log(res);
     setMyPosts(myPosts.filter((post) => post._id !== id));
  }
});

  };
  const handleEdit = (id)=>{
    navigate(`/dashboard/editPost/${id}`);
  }

  return (
    <div className="p-6 max-w-4xl lg:min-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">My Posts</h2>
      <table className="w-full table-auto border shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 text-primary">Post Title</th>
            <th className="p-2 text-primary">Date</th>
            <th className="p-2 text-primary">Votes</th>
            <th className="p-2 text-primary">Comments</th>
            <th className="p-2 text-primary">Delete</th>
            <th className="p-2 text-primary">Edit</th>
          </tr>
        </thead>
        <tbody>
          {myPosts.map((post) => (
            <tr key={post._id} className="border-t">
              <td className="p-2 ">{post.title}</td>
             <td className="p-2">
               {format(new Date(post.createdAt), "dd/MM/yyyy")}
            </td>
              <td className="p-2 ">{post.upVote - post.downVote}</td>
              <td className="p-2">
                <button
                  onClick={() => navigate(`/dashboard/comments/${post._id}`)}
                  className="btn btn-sm btn-info"
                >
                  Comments
                </button>
              </td>
              <td className="p-2">
                <button
                  onClick={() => handleDelete(post._id)}
                  className="btn btn-sm btn-error"
                >
                  Delete
                </button>
              </td>
              <td className="p-2">
                <button
                  onClick={() => handleEdit(post._id)}
                  className="btn btn-sm btn-success"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyPosts;
