import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../layout/MainLayout";
import App from "../App";
import Contact from "../pages/Contact";
import { getUsers } from "../apis/usersApi";

let About = lazy(() => import("../pages/About"));
let Contact = lazy(() => import("../pages/Contact"));

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "",
          element: <App />,
        },
        {
          path: "contact",
          element: (
            <Suspense fallback={<h1>Loading Contact ...</h1>}>
              <Contact />
            </Suspense>
          ),
        },
        {
          path: "about",
          loader: getUsers,
          hydrateFallbackElement: <h1>Loading Users Data...</h1>,
          element: (
            <Suspense fallback={<h1>Loading About ...</h1>}>
              <About />
            </Suspense>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
