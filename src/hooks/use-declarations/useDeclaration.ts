import { useEffect, useReducer, useRef } from "react";
import { search } from "../../services";
import { applicationReducer, initialState } from "../../context/ApplicationReducer";


function useDeclaration() {
    const filterRef = useRef<HTMLInputElement>(null);
    const [state, dispatch] = useReducer(applicationReducer, initialState);
    const { searchTerm } = state;

    const updateDeclarationStatus = (data: { id: string, status: string }) => {
        dispatch({ type: "UPDATE_DECLARATION_STATUS", payload: data });
    };

    const sortByStatus = () => {
        /*
        trie les déclarations par statut en fonction de l'ordre actuel (ascendant ou descendant).
        le reducer s'occupe de déterminer le nouvel ordre et de retourner une copie triée.
        */
        dispatch({ type: "SORT_BY_STATUS" });
    }

    const sortByDate = () => {
        dispatch({ type: "SORT_BY_DATE" });
    }

    /*
    récupère les déclarations depuis le serveur en utilisant la fonction search
    et met à jour l'état des déclarations avec les données récupérées.
    */
    const getDeclarations = async () => {
        const data = await search("declarations");
        dispatch({ type: "SET_DECLARATIONS", payload: data });
    }


    const filterDeclarations = () => {
        /*
        appelée à chaque frappe dans le champ de recherche : on enregistre juste le texte saisi.
        */
        const value = filterRef.current?.value.toLowerCase() || "";
        dispatch({ type: "SET_SEARCH_TERM", payload: value });
    }

    /*
    liste "dérivée" : recalculée à chaque rendu à partir de la liste complète + du texte recherché.
    effacer une lettre élargit donc bien les résultats, sans refaire d'appel au serveur.
    */
    const declarations = state.declarations.filter((declaration) => {
        const childName = `${declaration.child?.firstName} ${declaration.child?.lastName}`.toLowerCase();
        return childName.includes(searchTerm);
    });
    /*
    utilise l'effet useEffect pour appeler la fonction getDeclarations une seule fois lors du montage du composant.
    */
    useEffect(() => {
        getDeclarations();
    }, []);
    return { declarations, sortByStatus, sortByDate, filterRef, filterDeclarations, updateDeclarationStatus };
}
export { useDeclaration };
