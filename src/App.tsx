import { createBrowserRouter } from "react-router-dom";
import { Home, Login, SignUp } from "./pages";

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
    element: <Home />,
  },
]);
