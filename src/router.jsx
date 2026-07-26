import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "./Layouts/Mainlayout";
import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import Cart from "./pages/Cart/Cart";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ProductDetails from "./pages/Products/ProductDetalis";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout/>,
    children:
    [
      {
        index:true,
        element:<Home/>,
      },
      {
        path:"Products",
        element:<Products/>,
        
      },

      {
      path:"Products/:id",
      element:<ProductDetails/>
      },
      {
        path:"Cart",
        element:<Cart/>,
      },
      {
        path:"Login",
        element:<Login/>,
      },
      {
        path:"Register",
        element:<Register/>,
      },
    ]
    },
]);

export default router;