import React, { useContext } from 'react'
import { useRequest } from '../hooks/use-requests/useRequest'

type Props = {
  children?: React.ReactNode;
}

//Retourne le type de l'état de useRequest pour l'utiliser dans le contexte
type RequestContextType = ReturnType<typeof useRequest>;

export const RequestContext = React.createContext<RequestContextType | undefined>(undefined);

function RequestContextProvider({ children }: Props) {
  const requestState = useRequest();

  return (
    <RequestContext.Provider value={requestState}>
      {children}
    </RequestContext.Provider>
  )
}

export function useRequestContext() {
  const context = useContext(RequestContext);
  if (!context) {
    throw new Error("useRequestContext doit être utilisé à l'intérieur d'un <RequestContextProvider>");
  }
  return context;
}

export default RequestContextProvider
