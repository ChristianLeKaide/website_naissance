import { useReducer } from "react";
import { search } from "../../services";
import { authReducer, type AuthState } from "../../context/AuthReducer";
import type { User } from "../../types/User";

const STORAGE_KEY = "naissances.user";

/*
au démarrage de l'application, on relit l'utilisateur sauvegardé dans le navigateur :
c'est ce qui permet de rester connecté après un F5.
*/
const loadInitialState = (): AuthState => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return { user: saved ? JSON.parse(saved) : null };
    } catch {
        return { user: null };
    }
};

function useAuth() {
    // le 3e argument de useReducer calcule l'état initial une seule fois, au premier rendu
    const [state, dispatch] = useReducer(authReducer, undefined, loadInitialState);
    const { user } = state;

    /*
    SIMULATION : json-server n'a pas de vraie authentification.
    on cherche l'utilisateur par email, puis on compare le mot de passe dans le navigateur.
    avec un vrai backend, seule cette fonction changera (POST /login qui renvoie un jeton).
    retourne true si la connexion a réussi.
    */
    const login = async (email: string, password: string) => {
        const users = await search(`users?email:eq=${encodeURIComponent(email)}`);
        const found = users.find((u: User & { password: string }) => u.password === password);
        if (!found) {
            return false;
        }

        // on retire le mot de passe avant de garder l'utilisateur en mémoire
        const { password: _password, ...connectedUser } = found;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(connectedUser));
        dispatch({ type: "LOGIN", payload: connectedUser });
        return true;
    }

    const logout = () => {
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "LOGOUT" });
    }

    return { user, isAuthenticated: user !== null, login, logout };
}
export { useAuth };
