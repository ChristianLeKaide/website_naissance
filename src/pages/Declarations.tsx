import { DECLARATIONS, formatDate, getStatusColor, getStatusLabel } from "../utils"

function Declarations() {
  return (
    <div className=" bg-white shadow-md rounded-md">
        <article className="grid grid-cols-12 items-center">
            <span className={`p-1`}>N° declaration</span>
            <span className={`p-1`}>Date Declaration</span>
            <span className={`p-1 col-span-2`}> Nom enfant</span>
            <span className={`p-1`}>Date Naissance</span>
            <span className={`p-1`}>Lieu de Naissance</span>
            <span className={`p-1 col-span-2`}>Nom du Père</span>
            <span className={`p-1 col-span-2`}>Nom de la Mère</span>
            <span className={`p-1 text-center`}>Statut</span>
            <span className={`p-1`}>Actions</span>
        </article>        
        
        {DECLARATIONS.map((declaration, index) => (
            <article key={declaration._id} className={`grid grid-cols-12 p-1 ${
                index % 2 === 0 ? 'bg-gray-200' : 'bg-white'} items-center`}>

                <span className={`p-1`}>{declaration.declarationNumber}</span>
                <span className={`p-1`}>{formatDate(declaration.declarationDate)}</span>
                <span className={`p-1 col-span-2 flex flex-col`}>
                    <span >{declaration.child.firstName}</span>
                    <span className={`uppercase`}>{declaration.child.lastName}</span>
                </span>
                <span className={`p-1`}>{formatDate(declaration.child.birthDate)}</span>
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
                <span className={`p-1 text-center shadow-md hover:shadow-lg ${getStatusColor(declaration.status)}`}>{getStatusLabel(declaration.status)}</span>
                <span className={`p-1 flex flex-col`}>ACTION</span>

            </article> 
        ))}
    </div>
  )
}   

export default Declarations