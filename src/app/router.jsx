import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../pages/Home";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/Login";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/jobs",
        element: <h1>Jobs Page</h1>,
      },
      {
        path: "/jobs/:jobId",
        element: <h1>Job Details</h1>,
      },
    ],
  },
  {
    path: "register",
    element: <Register />,
  },
  {
    path: "login",
    element: <Login />,
  }
]);