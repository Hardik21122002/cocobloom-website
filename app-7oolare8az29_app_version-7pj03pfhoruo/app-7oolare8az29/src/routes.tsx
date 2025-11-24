import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import PaymentSuccess from "./pages/PaymentSuccess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import Farms from "./pages/Farms";
import FarmDetail from "./pages/FarmDetail";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import FAQ from "./pages/FAQ";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Privacy from "./pages/Privacy";
import SystemStatus from "./pages/SystemStatus";
import type { ReactNode } from "react";

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: "Home",
    path: "/",
    element: <Home />,
  },
  {
    name: "Products",
    path: "/products",
    element: <Products />,
  },
  {
    name: "Product Detail",
    path: "/products/:slug",
    element: <ProductDetail />,
    visible: false,
  },
  {
    name: "Farms",
    path: "/farms",
    element: <Farms />,
  },
  {
    name: "Farm Detail",
    path: "/farms/:slug",
    element: <FarmDetail />,
    visible: false,
  },
  {
    name: "Blog",
    path: "/blog",
    element: <Blog />,
  },
  {
    name: "Blog Post",
    path: "/blog/:slug",
    element: <BlogDetail />,
    visible: false,
  },
  {
    name: "About",
    path: "/about",
    element: <About />,
  },
  {
    name: "FAQ",
    path: "/faq",
    element: <FAQ />,
  },
  {
    name: "Shipping",
    path: "/shipping",
    element: <Shipping />,
    visible: false,
  },
  {
    name: "Returns",
    path: "/returns",
    element: <Returns />,
    visible: false,
  },
  {
    name: "Privacy",
    path: "/privacy",
    element: <Privacy />,
    visible: false,
  },
  {
    name: "Contact",
    path: "/contact",
    element: <Contact />,
  },
  {
    name: "Cart",
    path: "/cart",
    element: <Cart />,
    visible: false,
  },
  {
    name: "Checkout",
    path: "/checkout",
    element: <Checkout />,
    visible: false,
  },
  {
    name: "Payment Success",
    path: "/payment-success",
    element: <PaymentSuccess />,
    visible: false,
  },
  {
    name: "Login",
    path: "/login",
    element: <Login />,
    visible: false,
  },
  {
    name: "Register",
    path: "/register",
    element: <Register />,
    visible: false,
  },
  {
    name: "Profile",
    path: "/profile",
    element: <Profile />,
    visible: false,
  },
  {
    name: "Orders",
    path: "/orders",
    element: <Orders />,
    visible: false,
  },
  {
    name: "Wishlist",
    path: "/wishlist",
    element: <Wishlist />,
    visible: false,
  },
  {
    name: "Admin",
    path: "/admin",
    element: <Admin />,
    visible: false,
  },
  {
    name: "System Status",
    path: "/system-status",
    element: <SystemStatus />,
    visible: false,
  },
];

export default routes;