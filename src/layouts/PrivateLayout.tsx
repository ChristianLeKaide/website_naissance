
import { Outlet } from "react-router";
import Nav from "../components/nav/Nav";
import ApplicationContextProvider from "../context/ApplicationContextProvider";
import RequestContextProvider from "../context/RequestContextProvider";
import { useAuthContext } from "../context/AuthContextProvider";

function PrivateLayout() {
  const { user } = useAuthContext();

  return (
    <ApplicationContextProvider>
    <RequestContextProvider>
      <section className="min-h-screen">
          <Nav />
          <main className="wrapper ml-60 mr-4">
              <header className="flex justify-between my-3 px-3 text-xl font-bold">
                  <h3>declarations</h3>
                  <span>{user?.firstName} {user?.lastName}</span>
              </header>
              <Outlet />
          </main>

      </section>
    </RequestContextProvider>
    </ApplicationContextProvider>
  )
}

export default PrivateLayout