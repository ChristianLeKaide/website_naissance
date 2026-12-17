import { Outlet } from "react-router";
import AuthContextProvider from "./context/AuthContextProvider";

function App() {
  return (
    <AuthContextProvider>
      <main className="bg-gray-200 min-h-screen">
        <Outlet />
      </main>
    </AuthContextProvider>
  )
}

export default App