
import type { Declaration } from "../../types/Declaration";
import DeclaratioItem from "./DeclaratioItem";
import { BiSort } from "react-icons/bi";
import { useApplicationContext } from "../../context/ApplicationContextProvider";

function DeclarationsItems() {
        const { declarations, sortByStatus, sortByDate } = useApplicationContext();
  return (
    <>
        <article className="grid grid-cols-12 items-center">
            <span className={`p-1`}>N° declaration</span>
            <button type="button" onClick={() => sortByDate()}
            className={`p-1 text-center flex justify-between`}>Date Declaration <BiSort /></button>
            <span className={`p-1 col-span-2`}> Nom enfant</span>
            <span className={`p-1`}>Date Naissance</span>
            <span className={`p-1`}>Lieu de Naissance</span>
            <span className={`p-1 col-span-2`}>Nom du Père</span>
            <span className={`p-1 col-span-2`}>Nom de la Mère</span>
            <button type="button" onClick={() => sortByStatus()}
            className={`p-1 text-center flex justify-between`}>Statut <BiSort /></button>
            <span className={`p-1 text-center`}>Actions</span>
        </article>        
        
        {declarations.map((declaration : Declaration, index : number) => (
            <DeclaratioItem key={declaration._id} declaration={declaration} index={index} />
        ))}
    </>
  )
}

export default DeclarationsItems