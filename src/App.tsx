import { createBrowserRouter } from "react-router-dom";
import { Home, Login, SignUp } from "./pages";
import Layout from "./pages/Layout";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/home",
    element: <Layout />,
    children: [
      {
        path: "/home",
        element: <Home />,
      },
    ],
  },
]);
