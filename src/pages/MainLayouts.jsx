import React from 'react';
import Navbar from '../component/Navbar';
import { Outlet } from 'react-router';
import Footer from '../component/Footer';

const MainLayouts = () => {
    return (
        <>   
            <Outlet></Outlet>
        </>
    );
};

export default MainLayouts;