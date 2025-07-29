import React, { use, useEffect, useState, } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { FaHome, FaRegNewspaper, FaUserCircle, FaUsersCog, FaBullhorn, FaHandsHelping } from 'react-icons/fa';
import { MdLocalOffer, MdOutlineAddCircle, MdPostAdd, MdReport } from 'react-icons/md';
import { RiUserSettingsLine } from "react-icons/ri";
import logo from '/images/logo.png'
import { AuthContext } from '../provider/AuthProvider';
import axios from 'axios';



const DashboardLayout = () => {

    const { user } = use(AuthContext);
    const [role, setRole] = useState('')
    useEffect(() => {
        if (!user?.email) return;

        const fetchRole = async () => {
            try {
                const res = await axios.get(`https://b11-a12-server.vercel.app/users`);
                const match = res.data.find((param) => param.email === user.email);
                if (match) {
                    setRole(match.role);
                }
            } catch (error) {
                console.error("Error fetching role:", error);
            }
        };

        fetchRole();
    }, [user?.email]);

    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">

                {/* Navbar */}
                <div className="navbar bg-base-300 w-full lg:hidden">
                    <div className="flex-none ">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-6 w-6 stroke-current"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            </svg>
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2 lg:hidden">Dashboard</div>

                </div>
                {/* Page content here */}
                <Outlet></Outlet>
                {/* Page content here */}

            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
                    {/* Sidebar content here */}
                    <Link to='/'><img className='max-w-[75px]' src={logo} alt="" /></Link>
                    <p className='font-bold text-2xl text-primary my-1 lg:my-3'>Welcome , {user?.displayName} <FaHandsHelping className='inline-block ml-2' ></FaHandsHelping> </p>

                    {user && role === 'user' && <>
                        <li>
                            <NavLink to="/dashboard/dashboardHome">
                                <FaHome className="inline-block mr-2" />
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/addPost">

                                <MdPostAdd className="inline-block mr-2" />
                                Add Post
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/myPost">

                                <FaRegNewspaper className="inline-block mr-2" />
                                My Post
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/myProfile">

                                <FaUserCircle className="inline-block mr-2" />
                                My Profile
                            </NavLink>
                        </li>

                    </>}


                    {/* admin link */}

                    {user && role === 'admin' && <>
                        <li>
                            <NavLink to="/dashboard/adminProfile">

                                <FaUsersCog className="inline-block mr-2" />
                                Admin Profile
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/manageUsers">

                                <RiUserSettingsLine className="inline-block mr-2" />
                                Manage Users
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/makeAnnounce">

                                <FaBullhorn className="inline-block mr-2" />
                                Make Announcement
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/reportedCoommnets">

                                <MdReport className="inline-block mr-2" />
                                Reported Comment
                            </NavLink>
                        </li>

                    </>}

                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;