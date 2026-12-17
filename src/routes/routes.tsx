
import { createBrowserRouter } from "react-router";
import App from "../App.tsx";
import Declarations from "../pages/Declarations.tsx";
import ErrorPage from "../ErrorPage.tsx";
import Home from "../pages/Home.tsx";
import PrivateLayout from "../layouts/PrivateLayout.tsx"
import DeclarationEdit from "../pages/DeclarationEdit.tsx";
import RequestEdit from "../pages/requests/RequestEdit.tsx";
import Request from "../pages/requests/Request.tsx";
import Login from "../pages/Login.tsx";
import RequireAuth from "../components/auth/RequireAuth.tsx";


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
        path: "login",
        element: <Login />,
      },
      {
        path: "private",
        element: (
          <RequireAuth>
            <PrivateLayout />
          </RequireAuth>
        ),
        children: [
          { 
            index: true,
            element: <Declarations />
          },
          {
            path: "declarations", 
            element: <Declarations />
          },
          { path: "declarations/new", 
            element: <DeclarationEdit />
          },
          { path: "requests", 
            element: <Request />
          },
          { path: "requests/new", 
            element: <RequestEdit />
          }
        ],
      },
    ],
  },
]);

export {router};