import React, { useContext } from 'react'
import { useDeclaration } from '../hooks/use-declarations/useDeclaration'

type Props = {
  children?: React.ReactNode;
}

//Retourne le type de l'état de useDeclaration pour l'utiliser dans le contexte
type ApplicationContextType = ReturnType<typeof useDeclaration>;

export const ApplicationContext = React.createContext<ApplicationContextType | undefined>(undefined);

function ApplicationContextProvider({ children }: Props) {
  const declarationState = useDeclaration();

  return (
    <ApplicationContext.Provider value={declarationState}>
      {children}
    </ApplicationContext.Provider>
  )
}

export function useApplicationContext() {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error("useApplicationContext doit être utilisé à l'intérieur d'un <ApplicationContextProvider>");
  }
  return context;
}

export default ApplicationContextProvider