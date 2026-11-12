import { useRef } from 'react'
import PageFilter from '../../components/shared/PageFilter'

function Request() {
  const filterRef = useRef<HTMLInputElement>(null);

  const filterRequests = () => {
    // TODO : brancher sur un futur useRequest()/Context des demandes,
    // sur le même modèle que useDeclaration().
  };

  return (
    <>
        <PageFilter
          placeholder="Rechercher une demande..."
          btnText="Nouvelle demande"
          btnLink="/private/requests/new"
          filterRef={filterRef}
          onFilter={filterRequests}
        />

        <div className=" bg-white shadow-md rounded-md">
          {/* TODO : <RequestsItems /> une fois les données des demandes branchées */}
      </div>
    </>
  )
}

export default Request