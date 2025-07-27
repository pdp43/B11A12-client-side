// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const AdminUsers = () => {
//   const [users, setUsers] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");

//   const fetchUsers = async (search = "") => {
//     const { data } = await axios.get(`http://localhost:3000/api/users?search=${search}`);
//     setUsers(data);
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);
//     fetchUsers(value);
//   };

//   const makeAdmin = async (userId) => {
//     await axios.put(`http://localhost:5000/api/users/${userId}/make-admin`);
//     fetchUsers(searchTerm);
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">User Management</h2>

//       <input
//         type="text"
//         placeholder="Search by username..."
//         value={searchTerm}
//         onChange={handleSearch}
//         className="mb-4 p-2 border border-gray-300 rounded w-full max-w-sm"
//       />

//       <table className="table-auto w-full border border-collapse">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="px-4 py-2 border">Name</th>
//             <th className="px-4 py-2 border">Email</th>
//             <th className="px-4 py-2 border">Subscription</th>
//             <th className="px-4 py-2 border">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user._id} className="text-center">
//               <td className="border px-4 py-2">{user.name}</td>
//               <td className="border px-4 py-2">{user.email}</td>
//               <td className="border px-4 py-2">
//                 {user.isGoldMember ? (
//                   <span className="text-yellow-500 font-semibold">Gold Member</span>
//                 ) : (
//                   "Free User"
//                 )}
//               </td>
//               <td className="border px-4 py-2">
//                 {user.role === "admin" ? (
//                   <span className="text-green-500 font-semibold">Admin</span>
//                 ) : (
//                   <button
//                     onClick={() => makeAdmin(user._id)}
//                     className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
//                   >
//                     Make Admin
//                   </button>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AdminUsers;



import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import axios from "axios";
import Swal from "sweetalert2";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = use(AuthContext);

  useEffect(() => {
    fetch(`http://localhost:3000/users`)
      .then(res => res.json())
      .then(data => {
        const matched1 = data?.filter(para => para.role === "user");
        setUsers(matched1)
        console.log(matched1)
      })
  }, [user]);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);

    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(value)
    );
    setUsers(filtered);

  };

  // const makeAdmin = async (id) => {
  //   const response = await axios.put(`http://localhost:3000/users/${id}`, {
  //     role: "admin"
  //   });
  //   console.log(response)
  //   setUsers(users.filter((user) => user._id !== id));
  // };

  const makeAdmin =  (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes,Make Admin!"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Done!",
          text: "Make Admin is successfull!!",
          icon: "success"
        });
        const response = axios.put(`http://localhost:3000/users/${id}`, {
          role: "admin"
        });
        console.log(response)
        setUsers(users.filter((user) => user._id !== id));
      }
    });

  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-primary">User Management</h2>

      <input
        type="text"
        placeholder="Search by username..."
        value={searchTerm}
        onChange={handleSearch}
        className="mb-4 p-2 border border-gray-300 rounded w-full max-w-sm"
      />

      <table className="table-auto w-full border border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="px-4 py-2 border text-primary">Name</th>
            <th className="px-4 py-2 border text-primary">Email</th>
            <th className="px-4 py-2 border text-primary">Subscription</th>
            <th className="px-4 py-2 border text-primary">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id} className="text-center">
                <td className="border px-4 py-2">{user.name}</td>
                <td className="border px-4 py-2">{user.email}</td>
                <td className="border px-4 py-2">
                  {user.membership === 'yes' ? (
                    <span className="text-yellow-600 font-semibold">Gold Member</span>
                  ) : (
                    <span className="text-secondary">Free User</span>
                  )}
                </td>
                <td className="border px-4 py-2">
                  {user.role === "admin" ? (
                    <span className="text-green-600 font-semibold">Admin</span>
                  ) : (
                    <button
                      onClick={() => makeAdmin(user._id)}
                      className="bg-secondary text-white px-3 py-1 rounded hover:bg-primary hover:cursor-pointer"
                    >
                      Make Admin
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center py-4 text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
