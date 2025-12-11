import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import React, { lazy, Suspense } from "react";
import { Spinner } from "@/components/ui/spinner"


// Lazy load components
const ViewTrip = lazy(() => import('../pages/ViewTrip'));
const Home = lazy(() => import('../pages/Home'));
const CreatePlan = lazy(() => import('../pages/CreatePlan')); 

const pageLoader = () => (
  <div className="flex items-center justify-center h-screen w-screen fixed inset-0">
    <Spinner className="w-16 h-16 text-blue-500" />
  </div>
);
const withSuspense = (Component) => (
  <Suspense fallback={pageLoader()}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: withSuspense(Home) },
      { path: 'create-plan', element: withSuspense(CreatePlan) },
      { path: 'view-trip/:id', element: withSuspense(ViewTrip) },
    ],
  },
  {
    path: "/signin",
    element: (
        <PublicLayout />
    ),

  },

]);

export default router;

// Exporting PublicRoutes component (both render and export in uin one step)
// export const PublicRoutes = () => <RouterProvider router={router} />;