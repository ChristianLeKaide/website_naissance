import PageFilter from '../../components/shared/PageFilter'
import RequestsItems from '../../components/requests/RequestsItems'
import { useRequestContext } from '../../context/RequestContextProvider'

function Request() {
  const { filterRef, filterRequests } = useRequestContext();

  return (
    <>
        <PageFilter
          placeholder="Rechercher par nom, prénom"
          btnText="Nouvelle demande"
          btnLink="/private/requests/new"
          filterRef={filterRef}
          onFilter={filterRequests}
        />

        <div className=" bg-white shadow-md rounded-md">
          <RequestsItems />
        </div>
    </>
  )
}

export default Request
