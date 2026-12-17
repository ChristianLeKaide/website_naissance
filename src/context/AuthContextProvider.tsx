import React, { useContext } from 'react'
import { useAuth } from '../hooks/use-auth/useAuth'

type Props = {
  children?: React.ReactNode;
}

//Retourne le type de l'état de useAuth pour l'utiliser dans le contexte
type AuthContextType = ReturnType<typeof useAuth>;

export const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

function AuthContextProvider({ children }: Props) {
  const authState = useAuth();

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext doit être utilisé à l'intérieur d'un <AuthContextProvider>");
  }
  return context;
}

export default AuthContextProvider
