import React from "react";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import PrivateRoute from "../components/PrivateRoute";
import AllGroups from './../pages/Home/Groups/AllGroups';
import GroupDetails from './../pages/Home/Groups/GroupDetails';
import MyGroups from './../pages/Home/Groups/MyGroups';
import UpdateGroups from './../pages/Home/Groups/UpdateGroups';
import Login from './../pages/Home/Auth/Login';
import Register from './../pages/Home/Auth/Register';
import NotFound from './../pages/Home/Others/NotFound';
import Loader from './../pages/Home/Others/Loader';
import CreateGroupForm from "../pages/Home/Groups/CreatGroupForm";
 

 const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "groups",
        element: <AllGroups/>,
      },
      {
        path: "groups/:id",
        element: (
          <PrivateRoute>
            <GroupDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "create-group",
        element: (
          <PrivateRoute>
            <CreateGroupForm />
          </PrivateRoute>
        ),
      },
      {
        path: "my-groups",
        element: (
          <PrivateRoute>
            <MyGroups />
          </PrivateRoute>
        ),
      },
      {
        path: "update-group/:id",
        element: (
          <PrivateRoute>
            <UpdateGroups/>
          </PrivateRoute>
        ),
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "loader",
        element: <Loader />,
      },
    ],
  },
]);

 export default router;

