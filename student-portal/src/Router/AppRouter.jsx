import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router"; // ✅ correct import

import users from "../data/users";
import Main from "../layout/Main";
import Dashboard from "../Pages/Dashboard";
import ProfileList from "../Pages/ProfileList";
import ProfileDetails from "../Pages/ProfileDetails";
import Jobs from "../Pages/Jobs";
import EditProfile from "../Feature/EditProfile";
import Recommend from "../component/Recommend";
import Auth from "../layout/Auth";
import InterviewSchedule from "../Pages/InterviewSchedule";

// 🔥 Loader (optional but best)
const profileLoader = ({ params }) => {
  return users.find((u) => u.id === parseInt(params.id));
};

const AppRouter = () => {
  const router = createBrowserRouter([
    // 🔐 Auth Page
    {
      path: "/",
      element: <Auth />,
    },

    // 🏠 Main Layout (Protected Area)
    {
      path: "/main",
      element: <Main />,
      children: [
        {
          path: "", // 👉 /main
          element: <Dashboard />,
        },
        {
          path: "profile", // 👉 /main/profile
          element: <ProfileList />,
        },
        {
          path: "profile/:id",
           element: <ProfileDetails />,
        },
        {
          path: "jobs", // 👉 /main/jobs
          element: <Jobs />,
        },
        {
          path: "edit/:id", // 👉 /main/edit/1
          element: <EditProfile />,
        },
        {
          path: "InterviewSchedule", // 👉 /main/InterviewSchedule
          element: <InterviewSchedule />,
        },
        {
          path: "recommend", // 👉 /main/recommend
          element: <Recommend />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;