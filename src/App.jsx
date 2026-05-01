import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import Layout from "./layout/layout";
import { Suspense } from "react";
import { Home, Category, Contact } from "./router/router";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Home />
            </Suspense>
          ),
        },
        {
          path: "Category",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Category />
            </Suspense>
          ),
        },
        {
          path: "Contact",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Contact />
            </Suspense>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
