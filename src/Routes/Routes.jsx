import { createBrowserRouter } from "react-router";
import Home from './../pages/Home';
import Apps from "../pages/Apps";
import Installation from './../pages/Installation';
import MainLayout from "../pages/Layouts/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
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
    ]
  },
]);

export default router;