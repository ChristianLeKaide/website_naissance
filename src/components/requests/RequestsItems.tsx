
import type { Request } from "../../types/Request";
import RequestItem from "./RequestItem";
import { BiSort } from "react-icons/bi";
import { useRequestContext } from "../../context/RequestContextProvider";

function RequestsItems() {
        const { requests, sortByStatus, sortByDate } = useRequestContext();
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
            className={`p-1 col-span-2 text-center flex justify-between`}>Statut <BiSort /></button>
        </article>

        {requests.map((request : Request, index : number) => (
            <RequestItem key={request._id} request={request} index={index} />
        ))}
    </>
  )
}

export default RequestsItems
