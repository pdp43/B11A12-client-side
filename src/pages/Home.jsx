

import Navbar from '../component/Navbar';
import Footer from '../component/Footer';
import { Outlet } from 'react-router';


const Home = () => {

    // const data=useLoaderData()
    return (
        <>
        <div>
           <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
        </>
    );
};

export default Home;