import { formatDate} from '../../utils'
import ActionButton from '../shared/ActionButton'
import StatusBadge from '../shared/StatusBadge'

function DeclaratioItem({declaration, index}: {declaration: any, index: number}) {
  return (
                <article key={declaration._id} className={`grid grid-cols-12 p-1 ${
                index % 2 === 0 ? 'bg-gray-200' : 'bg-white'} items-center`}>

                <span className={`p-1`}>{declaration.declarationNumber}</span>
                <span className={`p-1`}>{declaration?.declarationDate ? formatDate(declaration?.declarationDate) : "N/A"}</span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{declaration.child.firstName}</span>
                    <span className={`uppercase`}>{declaration.child.lastName}</span>
                </span>
                <span className={`p-1`}>{declaration?.child?.birthDate ? formatDate(declaration.child.birthDate) : "N/A"}</span>
                <span className={`p-1`}>
                    <span >{declaration.child.birthPlace.country}</span>
                </span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{declaration.father.firstName}</span>
                    <span className={`uppercase`}>{declaration.father.lastName}</span>
                </span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{declaration.mother.firstName}</span>
                    <span className={`uppercase`}>{declaration.mother.lastName}</span>
                </span>
                <StatusBadge status={declaration.status} />
                <ActionButton classes="p-1 flex flex-col" action={() => {}}>
                    <span>Action</span>
                </ActionButton>

            </article> 
  )
}

export default DeclaratioItem