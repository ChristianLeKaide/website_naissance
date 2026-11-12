
import { useApplicationContext } from "../context/ApplicationContextProvider";
import DeclarationsItems from "../components/declarations/DeclarationsItems";
import PageFilter from "../components/shared/PageFilter";

function Declarations() {

  const { filterRef, filterDeclarations } = useApplicationContext();

  return (
    <>
      <PageFilter
        placeholder="Rechercher par nom, prénom"
        btnText="Nouvelle déclaration"
        btnLink="/private/declarations/new"
        filterRef={filterRef}
        onFilter={filterDeclarations}
      />

      <div className=" bg-white shadow-md rounded-md">
        <DeclarationsItems />
      </div>
    </>

  )
}

export default Declarations