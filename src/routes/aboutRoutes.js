// src/routes/aboutRoutes.js
import { lazy } from "react";
import { Navigate } from "react-router-dom";

const AboutPage = lazy(() => import("../Pages/aboutus/About-Us"));
const AboutContent = lazy(() =>
  import("../Pages/aboutus/newabout/AboutContent")
);

const aboutRoutes = {
  path: "about-us",
  element: <AboutPage />,
  children: [
    {
      path: ":sectionId",
      element: <AboutContent />,
    },
    {
      index: true,
      element: <Navigate to="company-profile" replace />,
    },
  ],
};

export default aboutRoutes;
