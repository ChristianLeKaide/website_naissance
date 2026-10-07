
import { useApplicationContext } from "../context/ApplicationContextProvider";
import DeclarationsItems from "../components/declarations/DeclarationsItems";
import { Link } from "react-router";

function Declarations() {

  const { filterRef, filterDeclarations } = useApplicationContext();

  return (
    <>
      <div className=" bg-white shadow-md rounded-md mb-3 p-2 flex justify-between items-center">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Rechercher par nom, prénom"
          className="p-1 border border-gray-300 rounded-md w-80"
          ref={filterRef}
          onKeyUp={filterDeclarations}
        />
  
        <Link to="/private/declarations/new" className="bg-green-500 text-white px-4 py-1 rounded-md hover:bg-green-600 transition-colors duration-300">
          Nouvelle déclaration
        </Link>
      </div>

      <div className=" bg-white shadow-md rounded-md">
        <DeclarationsItems />
      </div>
    </>
  
  )
}   

export default Declarations