
import { Link } from "react-router";
function Home() {
  return (
    <section className="container mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
      <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h2 className="text-2xl font-bold mb-4">Gestion des naissances</h2>
        <Link to="/private/declarations" className=" border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white py-2 px-4 rounded-md">
          Accéder aux déclarations
        </Link>
      </article>
    </section>
  )
}

export default Home