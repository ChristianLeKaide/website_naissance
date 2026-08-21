
import { useDeclaration } from "../hooks/use-delcarations/useDeclaration";
import DeclarationsItems from "../components/declarations/DeclarationsItems";

function Declarations() {
  const { declarations } = useDeclaration();

  return (
    <div className=" bg-white shadow-md rounded-md">
        <DeclarationsItems declarations={declarations} />
    </div>
  )
}   

export default Declarations