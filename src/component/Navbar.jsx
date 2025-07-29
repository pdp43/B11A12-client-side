import React, { use, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import img from '/images/logo.png'
import { FiLogOut } from 'react-icons/fi';
import axios from 'axios';



const Navbar = () => {

  const {user,logOut} = use(AuthContext);
  const [dropdown, setDropdown] = useState(false);
  const [announcementCount, setAnnouncementCount] = useState();
  const [showMember, setShowMember] = useState();
  const [isAdmin, setIsAdmin] = useState(false);
  const [from, setFrom] = useState('');
  const navigate = useNavigate();
useEffect(() => {
  if (user?.email) {
    fetch(`http://localhost:3000/users`)
      .then(res => res.json())
      .then(data => {
        const matched = data.find(para => para.email === user.email);
        if (matched) {
          if (matched.role === 'admin') {
            setShowMember(false);
            setIsAdmin(true)
          } else {
            setShowMember(true); // 👈 for normal users
          }
        } else {
          setShowMember(true); // 👈 fallback, assume normal
        }
      })
      .catch(err => {
        console.error("Failed to fetch users:", err);
        setShowMember(true); // 👈 safe fallback
      });

      axios.get(`http://localhost:3000/announce`)
      .then(res => {
        setAnnouncementCount(res?.data?.length)
      });

      if(isAdmin){
        setFrom("/dashboard/adminProfile")
      }
      else{
        setFrom("/dashboard/dashboardHome")
      }

  }
}, [user,isAdmin]);

    const handleLogout = () => {
      logOut()
        .then(() => {
         toast.success('Logout successfull!')
         setShowMember(true)
        })
        .catch((error) => {
          console.log(error);
        });
    };
    return (
        <div className="navbar bg-gray-100 shadow-lg border-b border-b-[#0F0F0F]/[10%]">
        <div className="navbar-start bg-gray-100">
         <div className="dropdown">
         <div tabIndex={0} role="button" className="btn btn-ghost bg-[#3a4a8d] lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul 
        tabIndex={0}
        className="menu menu-sm  dropdown-content bg-blue-400 rounded-box z-1 mt-3 w-52 p-2">
        <li className='text-primary'><NavLink to='/' className={({ isActive }) => (isActive ? 'font-bold underline ' : '')}>Home</NavLink></li>
        { showMember && <li className='text-primary'><NavLink to='/membership' className={({ isActive }) => (isActive ? 'font-bold underline ' : '')}>Membership</NavLink></li>}
      </ul>
    </div>
    <div>
      
      <Link to='/' className=''><img src={img} alt="" className='className="h-10 w-[40px] md:w-[60px] lg:ml-10' /></Link>
      
    </div>
   <h2 className='text-primary text-2xl font-extrabold'>Pulse Forum</h2>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">

      <li className='text-xl font-sans text-primary'><NavLink to='/' className={({ isActive }) => (isActive ? 'font-bold border-gray-700 border-b-2' : '')}>Home</NavLink></li>
      { showMember && <li className='text-xl font-sans text-primary'><NavLink to='/membership' className={({ isActive }) => (isActive ? 'font-bold border-gray-700 border-b-2' : '')}>Membership</NavLink></li>}    </ul>
  </div>
   <div className="navbar-end">
     <div className="relative lg:mr-5">
          <button className="text-2xl">
            🔔
          </button>
          {announcementCount > 0 && (
            <span className="badge badge-sm badge-error absolute -top-1 -right-1">
              {announcementCount}
            </span>
          )}
        </div>
    {user?
    <div className="relative lg:mr-5">
            <img
              src={user.photoURL }
              alt="profile"
              className="w-10 h-10 rounded-full hover:scale-125 cursor-pointer border"
              onClick={() => setDropdown(!dropdown)}
            />
            {dropdown && (
              <div className="absolute right-0 mt-2 w-40 bg-white border shadow rounded">
                <div className="px-4 py-2 text-primary text-sm border-b">{user.displayName}</div>
                <button onClick={() => { setDropdown(false); navigate(from); }} className="w-full text-primary text-left px-4 py-2 hover:bg-gray-100">
                  Dashboard
                </button>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-700 flex flex-row">
                  Logout <FiLogOut className='mt-1 ml-2'></FiLogOut>
                </button>
              </div>
            )}
      </div> : 
        <Link to="/login" className="bg-primary text-white lg:mr-8 px-4 py-1 rounded hover:bg-violet-900">
            Join Us
          </Link>
      }
    
  </div>
  </div>
 );
};

export default Navbar;

