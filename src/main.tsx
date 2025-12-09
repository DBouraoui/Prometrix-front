import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RegisterPage from "@/pages/Register.tsx";
import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'
import Home from "@/pages/Home.tsx";
import {Toaster} from "sonner";
import LoginPage from "@/pages/Login.tsx";
import DashboardPage from "@/pages/Dashboard.tsx";

const queryClient = new QueryClient()

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/register",
        element: <RegisterPage />,
    },
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        path: "/dashboard",
        element: <DashboardPage />,
    },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
          <Toaster />
      </QueryClientProvider>
  </StrictMode>,
)
