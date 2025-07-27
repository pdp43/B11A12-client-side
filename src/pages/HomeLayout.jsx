
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';
import { Outlet } from 'react-router';
import Banner from '../component/Banner';
import TagsSection from '../component/TagsSection';
import AnnouncementSection from '../component/AnnouncementSection';
import AllPosts from '../component/AllPosts';




const HomeLayout = () => {

    // const data=useLoaderData()
    return (
<div className="">
    <Banner></Banner>
    <TagsSection></TagsSection>
    <AnnouncementSection></AnnouncementSection>
    <AllPosts></AllPosts>
</div>
    );
};

export default HomeLayout;