import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Layout
import FrontOffice from "./components/layouts/FrontOffice";

// Páginas
import Homepage from "./pages/Homepage";
import Content from "./pages/Content";

import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";
import XmasGifts from "./pages/XmasGifts";
import GiftDetail from "./pages/GiftDetail";
import ErrorPage from "./pages/ErrorPage";
import RickAndMorty from "./pages/RickAndMorty";
import Holidays from "./pages/Holidays";
import Signup from "./pages/auth/Signup";
import CreatePlace from "./pages/CreatePlace";
import { AuthProvider } from "./contexts/AuthContext";
import LoginPage from "./pages/auth/Login";
import ProtectedRoute from "./components/layouts/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <FrontOffice />,

    children: [
      { index: true, element: <Homepage /> },
        {
        element: <ProtectedRoute allowedRoles={["student"]} />,
        children: [{ path: "/content", element: <Content /> }],
      },

      {
        element: <ProtectedRoute />,
        children: [{ path: "/courses", element: <CoursesList /> }],
      },
      { path: "course-detail/:name", element: <CourseDetail /> },
      { path: "gifts", element: <XmasGifts /> },
      { path: "gifts/:id", element: <GiftDetail /> },
      { path: "rickAndMorty", element: <RickAndMorty /> },
      { path: "Holidays", element: <Holidays /> },
      { path: "/registo", element: <Signup /> },
      { path: "create-place", element: <CreatePlace /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/nao-autorizado", element: <LoginPage /> },
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
