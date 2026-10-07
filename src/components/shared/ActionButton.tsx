import { getStatusLabel, STATUS } from "../../utils"
import { useApplicationContext } from "../../context/ApplicationContextProvider"

type Props = {
    id?: string,
    classes: string,
    children?: React.ReactElement,
}
function ActionButton({id, classes, children }: Props) {
  const { updateDeclarationStatus } = useApplicationContext();

  return (
    <div className={`text-center ${classes}`}>
      <select  onChange={(e) => {
        const selectedStatus = e.target.value;
        updateDeclarationStatus({id: id!, status: selectedStatus});
      }} className={`p-1 text-center shadow-md hover:shadow-lg border border-gray-300 rounded-md`}>
        <option value="">Selectionner</option>
        {STATUS.map((status) => (
          <option key={status} value={status}>{getStatusLabel(status)}</option>
        ))}
      </select>
    </div>
    
  )
}

export default ActionButton