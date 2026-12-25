import {
    createBrowserRouter,
} from "react-router-dom";
import Main from "../layouts/Main";
import Home from "../pages/Home/Home/Home";
import ProjectDetails from "../pages/ProjectDetails/ProjectDetails";
import BlogDetails from "../pages/BlogDetails/BlogDetails";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Main></Main>,
        children: [
            {
                path: '/',
                element: <Home></Home>
            },
            {
                path: '/projects/:id',
                element: <ProjectDetails></ProjectDetails>
            },
            {
                path: '/blog/:slug',
                element: <BlogDetails></BlogDetails>
            }
        ]
    },
]);