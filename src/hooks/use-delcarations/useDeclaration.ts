import { useEffect, useState } from "react";
import type { Declaration } from "../../types/Declaration";
import { search } from "../../services";


function useDeclaration() {
    const [declarations, setDeclarations] = useState<Declaration[]>([]);
    const getDeclarations = async () => {
        const data = await search("declarations");
        setDeclarations(data);
    }
    useEffect(() => {
        getDeclarations();
    }, []);
    return { declarations };
}
export { useDeclaration };