import { createRoot } from "react-dom/client"
import "./index.css"
import { router } from "@/app/app-router"
import { RouterProvider } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { AuthProvider } from "@/context/AuthContext"
import { LoadingProvider } from "@/context/LoadingContext"

createRoot(document.getElementById("root")).render(
  <LoadingProvider>
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" reverseOrder={false} />
    </AuthProvider>
  </LoadingProvider>
)