import { useEffect, useReducer, useRef } from "react";
import { search, save } from "../../services";
import { requestReducer, initialRequestState } from "../../context/RequestReducer";
import type { Request } from "../../types/Request";


function useRequest() {
    const filterRef = useRef<HTMLInputElement>(null);
    const [state, dispatch] = useReducer(requestReducer, initialRequestState);
    const { searchTerm } = state;

    /*
    récupère les demandes depuis le serveur (json-server) et les place dans l'état.
    */
    const getRequests = async () => {
        const data = await search("requests");
        dispatch({ type: "SET_REQUESTS", payload: data });
    }

    /*
    enregistre une nouvelle demande sur le serveur, puis l'ajoute à l'état
    pour qu'elle apparaisse directement dans la liste. retourne true si tout s'est bien passé.
    */
    const createRequest = async (request: Request) => {
        const { ok, data } = await save("requests", request);
        if (ok) {
            dispatch({ type: "ADD_REQUEST", payload: data });
        }
        return ok;
    }

    const sortByStatus = () => {
        dispatch({ type: "SORT_BY_STATUS" });
    }

    const sortByDate = () => {
        dispatch({ type: "SORT_BY_DATE" });
    }

    /*
    appelée à chaque frappe dans le champ de recherche : on enregistre juste le texte saisi.
    */
    const filterRequests = () => {
        const value = filterRef.current?.value.toLowerCase() || "";
        dispatch({ type: "SET_SEARCH_TERM", payload: value });
    }

    /*
    liste "dérivée" : recalculée à chaque rendu à partir de la liste complète + du texte recherché.
    contrairement aux déclarations, on ne perd jamais les données d'origine,
    donc effacer une lettre élargit bien les résultats sans refaire d'appel serveur.
    */
    const requests = state.requests.filter((request) => {
        const childName = `${request.child?.firstName} ${request.child?.lastName}`.toLowerCase();
        return childName.includes(searchTerm);
    });

    useEffect(() => {
        getRequests();
    }, []);

    return { requests, sortByStatus, sortByDate, filterRef, filterRequests, createRequest };
}
export { useRequest };
