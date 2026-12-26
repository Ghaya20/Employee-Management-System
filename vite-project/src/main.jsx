import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import AuthLayout from "./AuthLayout.jsx";
import Logins from "./authPages/Logins.jsx";
import ForgotPassword from "./authPages/ForgotPassword.jsx";
import Logout from "./authPages/Logout.jsx";

import RequireAuth from "./compnents/RequireAuth.jsx";
import AppLayout from "./AppLayout.jsx";
import MyTeam from "./appPages/MyTeam.jsx";
import Profile from "./appPages/Profile.jsx";
import LeaveApplication from "./appPages/LeaveApplication.jsx";
import Dashboards from "./appPages/Dashboards.jsx";
import ChangePassword from "./appPages/ChangePassword.jsx";
import LeaveApprovals from "./appPages/LeaveApprovals.jsx";
import ResetPassword from "./appPages/ResetPassword.jsx";

const router = createBrowserRouter([
  // {
  //   element: <AuthLayout />,
  //   children: [
  //     {
  //       path: "/login",
  //       element: <Logins />,
  //     },
  //     {
  //       path: "/forgot-password",
  //       element: <ForgotPassword />,
  //     },
  //     {
  //       path: "/logout",
  //       element: <Logout />,
  //     },
  //   ],
  // },
  {
    path: "/login",
    element: <Logins />,
  },
  {
    path: "/logout",
    element: <Logout />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword/>
  },

  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboards />,
          },
          {
            path: "/team",
            element: <MyTeam />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
          {
            path: "/leave",
            element: <LeaveApplication />,
          },
          {
            path: "/leave-approvals",
            element: <LeaveApprovals />,
          },
          {
            path: "/change-password",
            element: <ChangePassword />,
          },
        ],
      },
    ],
  },

  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
