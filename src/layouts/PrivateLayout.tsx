
import { Outlet } from "react-router";

function PrivateLayout() {
  return (
    <section className="container mx-auto p-3 border border-red-300 rounded-lg shadow-md">
        Private Layout
      <Outlet />
    </section>
  )
}

export default PrivateLayout