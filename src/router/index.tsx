import App from "@/App";
import AdminLayout from "@/lasyout/AdminLayout";
import About from "@/pages/About";
import Analytic from "@/pages/Analytic";
import { createBrowserRouter } from "react-router";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "about",
        Component: About,
      },
    ],
  },

  {
    Component: AdminLayout,
    path: "admin",
    children: [
      {
        path: "analytic",
        Component: Analytic,
      },
    ],
  },
 
]);
