
import { createBrowserRouter } from "react-router";
import App from "../App.tsx";
import Declarations from "../pages/Declarations.tsx";
import ErrorPage from "../ErrorPage.tsx";
import Home from "../pages/Home.tsx";
import PrivateLayout from "../layouts/PrivateLayout.tsx"
import DeclarationEdit from "../pages/DeclarationEdit.tsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
      children: [
      {
        index: true,
        element: <Home />,
      },
      { 
        path: "private",
        element: <PrivateLayout />,
        children: [
          { path: "declarations", 
            element: <Declarations />
          },
          { path: "declarations/new", 
            element: <DeclarationEdit />
          }
        ],
      },
    ],
  },
]);

export {router};