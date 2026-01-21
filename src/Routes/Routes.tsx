import { createBrowserRouter } from "react-router";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Register from "../pages/Register";

export  const router = createBrowserRouter([
  {
    path: "/",
        children: [
            { index: true, Component: Dashboard },
            {path:"/Login",Component:Login},
            {path:"/Register",Component:Register}
    ]
  },
]);