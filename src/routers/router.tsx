import { createBrowserRouter } from "react-router-dom";

import Login from "../pages/Login";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import ListUser from "../pages/ListUser";
import UserDetail from "../pages/UserDetail";

const routers = createBrowserRouter([
    {path: '/', element: <Home/>},
    {path: '/about', element: <About/>},
    {path: '/contact', element: <Contact/>},
    {path: '/login', element: <Login/>},
    {path: '/register', element: <Register/>},
    {path: '/list-user', element:<ListUser/>},
    {path: '/user/:id', element:<UserDetail/>},
    {path: '*', element: <NotFound/>}
])

export default routers;