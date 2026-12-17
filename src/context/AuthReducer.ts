import type { User } from "../types/User";

export type AuthState = {
    user: User | null;
};

export type AuthAction =
    | { type: "LOGIN"; payload: User }
    | { type: "LOGOUT" };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
    switch (action.type) {

        case "LOGIN":
            return { ...state, user: action.payload };

        case "LOGOUT":
            return { ...state, user: null };

        default:
            return state;
    }
}
