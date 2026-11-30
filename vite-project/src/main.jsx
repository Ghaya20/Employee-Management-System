import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

// import AuthLayout from "./AuthLayout.jsx";
// import Logins from "./authPages/Logins.jsx";
// import ForgotPassword from "./authPages/ForgotPassword.jsx";
// import Logout from "./authPages/Logout.jsx";

// import RequireAuth from "./compnents/RequireAuth.jsx";
// import AppLayout from "./AppLayout.jsx";
// import MyTeam from "./appPages/MyTeam.jsx";
// import Profile from "./appPages/Profile.jsx";
// import Leave from "./appPages/Leave.jsx";
import DashBoards from "./appPages/Dashboards.jsx";
import Profile from "./appPages/Profile.jsx";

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

  // {
  //   element: <RequireAuth />,
  //   children: [
  //     {
  //       element: <AppLayout />,
  //       children: [
  //         {
  //           path: "/dashboard",
  //           element: <DashBoard />,
  //         },
  //         {
  //           path: "/team",
  //           element: <MyTeam />,
  //         },
  //         {
  //           path: "/profile",
  //           element: <Profile />,
  //         },
  //         {
  //           path: "/leave",
  //           element: <Leave />,
  //         },
  //       ],
  //     },
  //   ],
  // },

   {
    path: "/",
    element: <Navigate to="/profile" replace />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "*",
    element: <Navigate to="/profile" replace />,
  },

  // {
  //   path: "*",
  //   element: <Navigate to="/login" replace />,
  // },
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
