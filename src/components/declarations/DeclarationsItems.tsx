
import type { Declaration } from "../../types/Declaration";
import DeclaratioItem from "./DeclaratioItem";

function DeclarationsItems(props: any) {
        const { declarations } = props;
  return (
    <>
        <article className="grid grid-cols-12 items-center">
            <span className={`p-1`}>N° declaration</span>
            <span className={`p-1`}>Date Declaration</span>
            <span className={`p-1 col-span-2`}> Nom enfant</span>
            <span className={`p-1`}>Date Naissance</span>
            <span className={`p-1`}>Lieu de Naissance</span>
            <span className={`p-1 col-span-2`}>Nom du Père</span>
            <span className={`p-1 col-span-2`}>Nom de la Mère</span>
            <span className={`p-1 text-center`}>Statut</span>
            <span className={`p-1 text-center`}>Actions</span>
        </article>        
        
        {declarations.map((declaration : Declaration, index : number) => (
            <DeclaratioItem declaration={declaration} index={index} />
        ))}
    </>
  )
}

export default DeclarationsItems