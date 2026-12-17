import React from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuthContext } from '../../context/AuthContextProvider'

type Props = {
  children: React.ReactNode;
}

/*
"garde" des routes privées : si personne n'est connecté, on redirige vers /login
en retenant la page demandée, pour y revenir après la connexion.
*/
function RequireAuth({ children }: Props) {
  const { isAuthenticated } = useAuthContext();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default RequireAuth
