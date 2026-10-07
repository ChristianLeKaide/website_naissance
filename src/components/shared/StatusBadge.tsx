
import { getStatusColor, getStatusLabel } from '../../utils'

function StatusBadge({ status }: {status: string}) {
  return (
    <span className={`p-1 mr-3 text-center shadow-md hover:shadow-lg ${getStatusColor(status)}`}>
        {getStatusLabel(status)}</span>
  )
}

export default StatusBadge