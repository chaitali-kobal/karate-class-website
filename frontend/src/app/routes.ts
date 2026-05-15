import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Portal } from "./pages/Portal";
import { SenseiProfile } from "./pages/SenseiProfile";
import { Milestones } from "./pages/Milestones";
import { Stats } from "./pages/Stats";
import { Store } from "./pages/Store";
import { StoreProducts } from "./pages/StoreProducts";
import { ProductDetail } from "./pages/ProductDetail";
import { Checkout } from "./pages/Checkout";
import { NotFound } from "./pages/NotFound";
import Admin from "./pages/Admin";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "sensei", Component: SenseiProfile },
      { path: "milestones", Component: Milestones },
      { path: "stats", Component: Stats },
      { path: "store", Component: Store },
      { path: "store/products", Component: StoreProducts },
      { path: "store/product/:id", Component: ProductDetail },
      { path: "store/checkout", Component: Checkout },
      { path: "*", Component: NotFound },
    ],
  },
  // ↓ These pages have their own full layout — no navbar
  {
    path: "/portal",
    Component: Portal,
  },
  {
    path: "/admin",
    Component: Admin,
  },
]);
