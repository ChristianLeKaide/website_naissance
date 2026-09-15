import { useEffect, useRef, useState } from "react";
import type { Declaration } from "../../types/Declaration";
import { search } from "../../services";


function useDeclaration() {
     const filterRef = useRef<any>(null);
    const [statusOrder, setStatusOrder] = useState<"asc" | "desc">("asc");
    const [dateOrder, setDateOrder] = useState<"asc" | "desc">("asc");
    const [declarations, setDeclarations] = useState<Declaration[]>([]);

    const sortByStatus = () => {
        /*
        trie les déclarations par statut en fonction de l'ordre actuel (ascendant ou descendant)
        et met à jour l'état des déclarations triées et l'ordre de tri pour le prochain clic.
        fonctionne en utilisant la méthode localeCompare pour comparer les statuts des déclarations.
        faiut attention à ne pas modifier directement l'état des déclarations, mais plutôt à créer une
        copie triée de celui-ci pour éviter les effets secondaires indésirables.
        */
        const sortedDeclarations = [...declarations].sort((a, b) => {

            if (statusOrder === "asc") {
                setStatusOrder("desc");
                return a.status.localeCompare(b.status);
            }
            setStatusOrder("asc");
            return b.status.localeCompare(a.status);
        });
        setDeclarations([...sortedDeclarations]);
    }

    const sortByDate = () => {
        const sortedDeclarations = [...declarations].sort((a, b) => {

            if (dateOrder === "asc") {
                setDateOrder("desc");
                return a.declarationDate.localeCompare(b.declarationDate);
            }
            setDateOrder("asc");
            return b.declarationDate.localeCompare(a.declarationDate);
        });
        setDeclarations([...sortedDeclarations]);
    }
    
    /*
    récupère les déclarations depuis le serveur en utilisant la fonction search
    et met à jour l'état des déclarations avec les données récupérées.
    */
    const getDeclarations = async () => {
        const data = await search("declarations");
        setDeclarations(data);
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

            setDeclarations([...filteredDeclarations]);
        }
    }
    /*
    utilise l'effet useEffect pour appeler la fonction getDeclarations une seule fois lors du montage du composant.
    */
    useEffect(() => {
        getDeclarations();
    }, []);
    return { declarations, sortByStatus, sortByDate, filterRef, filterDeclarations };
}
export { useDeclaration };