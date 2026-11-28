import { createBrowserRouter, Navigate } from "react-router";
import { Home } from "./pages/Home";
import { CaseStudy } from "./pages/CaseStudy";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/case-study/:projectId",
    Component: CaseStudy,
  },
  {
    path: "*",
    Component: () => <Navigate to="/" replace />,
  },
], { basename: import.meta.env.BASE_URL });
