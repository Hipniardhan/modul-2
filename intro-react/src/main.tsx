import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import RegisterPage from "./Pages/register/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./Pages/login/login.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);