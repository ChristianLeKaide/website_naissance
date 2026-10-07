import { useEffect, useReducer, useRef } from "react";
import { search } from "../../services";
import { applicationReducer, initialState } from "../../context/ApplicationReducer";


function useDeclaration() {
    const filterRef = useRef<any>(null);
    const [state, dispatch] = useReducer(applicationReducer, initialState);
    const { declarations } = state;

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
        filtre les déclarations en fonction de la valeur saisie dans le champ de recherche.
        */
        const searchTerm = filterRef.current?.value.toLowerCase() || "";
        if (searchTerm === "") {
            getDeclarations();
        } else {
            const filteredDeclarations = declarations.filter((declaration) => {
                const childName = `${declaration.child?.firstName} ${declaration.child?.lastName}`.toLowerCase();
                return childName.includes(searchTerm);
            });

            dispatch({ type: "SET_DECLARATIONS", payload: filteredDeclarations });
        }
    }
    /*
    utilise l'effet useEffect pour appeler la fonction getDeclarations une seule fois lors du montage du composant.
    */
    useEffect(() => {
        getDeclarations();
    }, []);
    return { declarations, sortByStatus, sortByDate, filterRef, filterDeclarations, updateDeclarationStatus };
}
export { useDeclaration };
