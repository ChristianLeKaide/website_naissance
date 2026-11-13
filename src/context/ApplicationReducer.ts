import type { Declaration } from "../types/Declaration";

export type ApplicationState = {
    declarations: Declaration[];
    searchTerm: string;
    statusOrder: "asc" | "desc";
    dateOrder: "asc" | "desc";
};

export const initialState: ApplicationState = {
    declarations: [],
    searchTerm: "",
    statusOrder: "asc",
    dateOrder: "asc",
};

export type ApplicationAction =
    | { type: "SET_DECLARATIONS"; payload: Declaration[] }
    | { type: "SET_SEARCH_TERM"; payload: string }
    | { type: "UPDATE_DECLARATION_STATUS"; payload: { id: string; status: string } }
    | { type: "SORT_BY_STATUS" }
    | { type: "SORT_BY_DATE" };

export function applicationReducer(state: ApplicationState, action: ApplicationAction): ApplicationState {
    switch (action.type) {

        case "SET_DECLARATIONS":
            return { ...state, declarations: action.payload };

        /*
        on mémorise seulement le texte recherché : la liste complète des déclarations reste intacte,
        c'est le hook qui calcule la liste filtrée à l'affichage.
        */
        case "SET_SEARCH_TERM":
            return { ...state, searchTerm: action.payload };

        case "UPDATE_DECLARATION_STATUS":
            return {
                ...state,
                declarations: state.declarations.map((declaration) =>
                    declaration._id === action.payload.id
                        ? { ...declaration, status: action.payload.status }
                        : declaration
                ),
            };

        case "SORT_BY_STATUS": {
            const sorted = [...state.declarations].sort((a, b) =>
                state.statusOrder === "asc"
                    ? a.status.localeCompare(b.status)
                    : b.status.localeCompare(a.status)
            );
            return {
                ...state,
                declarations: sorted,
                statusOrder: state.statusOrder === "asc" ? "desc" : "asc",
            };
        }

        case "SORT_BY_DATE": {
            const sorted = [...state.declarations].sort((a, b) =>
                state.dateOrder === "asc"
                    ? a.declarationDate.localeCompare(b.declarationDate)
                    : b.declarationDate.localeCompare(a.declarationDate)
            );
            return {
                ...state,
                declarations: sorted,
                dateOrder: state.dateOrder === "asc" ? "desc" : "asc",
            };
        }

        default:
            return state;
    }
}
