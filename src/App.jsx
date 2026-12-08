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

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <FrontOffice />,

    children: [
      { index: true, element: <Homepage /> },
      { path: "content", element: <Content /> },
      { path: "courses", element: <CoursesList /> },
      { path: "course-detail/:name", element: <CourseDetail /> },
      { path: "gifts", element: <XmasGifts /> },
      { path: "gifts/:id", element: <GiftDetail /> },
    ],
  },
]);

function App() {

  return <RouterProvider router={router} />;

}

export default App;
