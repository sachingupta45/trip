import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import CreatePlan from "../pages/CreatePlan";
import Home from "../pages/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout/>,
    children: [
      { index: true, element: <Home />},
      { path: 'create-plan', element: <CreatePlan /> },
    ],
  },
  {
    path: "/signin",
    element: <PublicLayout/>,
   
  },
 
]);

export default  router;

// Exporting PublicRoutes component (both render and export in uin one step)
// export const PublicRoutes = () => <RouterProvider router={router} />;