import type { Request } from "../types/Request";

export type RequestState = {
    requests: Request[];
    searchTerm: string;
    statusOrder: "asc" | "desc";
    dateOrder: "asc" | "desc";
};

export const initialRequestState: RequestState = {
    requests: [],
    searchTerm: "",
    statusOrder: "asc",
    dateOrder: "asc",
};

export type RequestAction =
    | { type: "SET_REQUESTS"; payload: Request[] }
    | { type: "ADD_REQUEST"; payload: Request }
    | { type: "SET_SEARCH_TERM"; payload: string }
    | { type: "SORT_BY_STATUS" }
    | { type: "SORT_BY_DATE" };

export function requestReducer(state: RequestState, action: RequestAction): RequestState {
    switch (action.type) {

        case "SET_REQUESTS":
            return { ...state, requests: action.payload };

        /*
        ajoute la nouvelle demande en tête de liste, sans recharger toutes les demandes depuis le serveur.
        */
        case "ADD_REQUEST":
            return { ...state, requests: [action.payload, ...state.requests] };

        /*
        on ne modifie PAS la liste "requests" ici : on mémorise seulement le texte recherché.
        la liste complète reste intacte, et c'est le hook qui calcule la liste filtrée à l'affichage.
        */
        case "SET_SEARCH_TERM":
            return { ...state, searchTerm: action.payload };

        case "SORT_BY_STATUS": {
            const sorted = [...state.requests].sort((a, b) =>
                state.statusOrder === "asc"
                    ? a.status.localeCompare(b.status)
                    : b.status.localeCompare(a.status)
            );
            return {
                ...state,
                requests: sorted,
                statusOrder: state.statusOrder === "asc" ? "desc" : "asc",
            };
        }

        case "SORT_BY_DATE": {
            const sorted = [...state.requests].sort((a, b) =>
                state.dateOrder === "asc"
                    ? a.declarationDate.localeCompare(b.declarationDate)
                    : b.declarationDate.localeCompare(a.declarationDate)
            );
            return {
                ...state,
                requests: sorted,
                dateOrder: state.dateOrder === "asc" ? "desc" : "asc",
            };
        }

        default:
            return state;
    }
}
