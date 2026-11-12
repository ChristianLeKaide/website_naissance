import { formatDate } from '../../utils'
import type { Request } from '../../types/Request'
import StatusBadge from '../shared/StatusBadge'

function RequestItem({request, index}: {request: Request, index: number}) {
  return (
            <article className={`grid grid-cols-12 p-1 ${
                index % 2 === 0 ? 'bg-gray-200' : 'bg-white'} items-center`}>

                <span className={`p-1`}>{request.declarationNumber}</span>
                <span className={`p-1`}>{request.declarationDate ? formatDate(request.declarationDate) : "N/A"}</span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{request.child.firstName}</span>
                    <span className={`uppercase`}>{request.child.lastName}</span>
                </span>
                <span className={`p-1`}>{request.child.birthDate ? formatDate(request.child.birthDate) : "N/A"}</span>
                <span className={`p-1`}>{request.child.birthPlace.country}</span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{request.father.firstName}</span>
                    <span className={`uppercase`}>{request.father.lastName}</span>
                </span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{request.mother.firstName}</span>
                    <span className={`uppercase`}>{request.mother.lastName}</span>
                </span>
                <span className={`col-span-2 flex justify-center`}>
                    <StatusBadge status={request.status} />
                </span>
            </article>
  )
}

export default RequestItem
