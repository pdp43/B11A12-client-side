import {
  createBrowserRouter,
} from "react-router";
import MainLayouts from "../pages/MainLayouts";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import Loading from "../pages/Loading";
import Login from "../pages/Login";
import Register from "../pages/Register";
import HomeLayout from "../pages/HomeLayout";
import Payment from "../component/Paymnet";
import DashboardLayout from "../pages/DashBoardLayout";
import AddPost from "../component/AddPost";
import MyPosts from "../component/MyPosts";
import MyProfile from "../component/MyProfile";
import AdminProfile from "../component/AdminProfile";
import MakeAnnouncement from "../component/MakeAnnouncement";
import ReportedComments from "../component/ReportedComments";
import PrivateRoute from "../provider/PrivateRoute";
import CommentsPage from "../component/CommentsPage";
import AdminUsers from "../component/AdminUsers";
import EditPost from "../component/EditPost";
import DashboardHome from "../component/DashboardHome";
import PostDetails from "../component/PostDetails";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",  
        hydrateFallbackElement: <Loading />,
        Component: Home,
        children: [
          {
            index: true,
            hydrateFallbackElement: <Loading />,
            Component: HomeLayout,
          },
          {
            path: "login",  
            Component: Login,
          },
          {
            path: "register",
            Component: Register,
          },
          {
            path: "/membership",
            element: <PrivateRoute><Payment></Payment></PrivateRoute>
          },
          {
            path: "/post/:postId",
            element: <PrivateRoute><PostDetails></PostDetails></PrivateRoute>
          },
        ],
      },
      {
        path : '/dashboard',
        hydrateFallbackElement:<Loading></Loading>,
        element : <DashboardLayout></DashboardLayout>,
        children : [
          {
            index : true,
            // path : '/dashboard/dashboardHome',
            element : <DashboardHome></DashboardHome>
          },
          {
            // index : true,
            path : '/dashboard/addPost',
            element : <AddPost></AddPost>
          },
          {
            path : '/dashboard/editPost/:postId',
            element : <EditPost></EditPost>
          },
          {
            path : '/dashboard/myPost',
            element : <MyPosts></MyPosts>
          },
          {
            path : '/dashboard/comments/:postId',
            element : <CommentsPage></CommentsPage>
          },
          {
            path : '/dashboard/myProfile',      
            hydrateFallbackElement : <Loading></Loading>,
            element : <MyProfile></MyProfile>
          },
          {
            path : '/dashboard/adminProfile',
            element : <AdminProfile></AdminProfile>
          },
          {
            path : '/dashboard/manageUsers',
            element : <AdminUsers></AdminUsers>
          },
          {
            path : '/dashboard/makeAnnounce',
            element : <MakeAnnouncement></MakeAnnouncement>
          },
          {
            path : '/dashboard/reportedCoommnets',
            element : <ReportedComments></ReportedComments>
          },
        ]
      }
    ],
  },
]);
