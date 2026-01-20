import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RoutineEditor from "./pages/RoutineEditor";
import Diagnostics from "./pages/Diagnostics";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/routine",
    element: <RoutineEditor />,
  },
  {
    path: "/diagnostics",
    element: <Diagnostics />,
  },
]);