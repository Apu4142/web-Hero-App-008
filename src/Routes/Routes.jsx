import { createBrowserRouter } from "react-router";
import Home from './../pages/Home';
import Apps from "../pages/Apps";
import Installation from './../pages/Installation';
import MainLayout from "../pages/Layouts/MainLayout";
import AppDetails from "../pages/AppDetails";
import ErrorPage from "../pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    errorElement: <ErrorPage/>,
    hydrateFallbackElement: <p>Loading...</p>,
    children:[
        {
            index: true,
            element: <Home/>
        },
        {
            path: '/apps',
            element: <Apps/>
        },
        {
            path: '/installation',
            element: <Installation/>
        
        },
        {
            path: '/app/:id',
            element: <AppDetails/>,
        },
      
    ]
  },
]);

export default router;