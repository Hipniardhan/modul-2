import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import RegisterPage from "./Pages/register/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./Pages/login/login.tsx";
import TodosPage from "./Pages/Todos/todos.tsx";
import StatePage from "./Pages/state/index.tsx";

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
  {
    path: "/todos",
    element: <TodosPage />,
  },
  {
    path: "/state",
    element: <StatePage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
