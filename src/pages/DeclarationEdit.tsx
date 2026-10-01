import { useForm, type SubmitHandler } from "react-hook-form"
import type { Profile } from "../types/Profile"

function DeclarationEdit() {

    const {register,handleSubmit,formState: { errors },} = useForm<Profile>()

    const onSubmit: SubmitHandler<Profile> = (data) => console.log(data)
  
  return (
    <article className=" bg-white shadow-md rounded-md p-4 w-1/2 mx-auto">
        <h1 className="mb-3 text-xl font-bold">Déclarer une naissance</h1>
        <form action="" onSubmit={handleSubmit(onSubmit)}>
            <h3 className="border-b border-gray-300">Informations de l'enfant</h3>
            <div className="form-field">

                <label htmlFor="child-firstName">Prénom</label>
                <input type="text" id="child-firstName" placeholder="Entrez le Prénom de l'enfant"
                {...register("firstName", { required: true })} />
                {errors.firstName && <span className="text-xs text-red-600">Le prénom est requis</span>}
            </div>
            <div className="form-field">

                <label htmlFor="child-lastName">Nom</label>
                <input type="text" id="child-lastName" placeholder="Entrez le Nom de l'enfant"
                {...register("lastName", { required: true })} />
                {errors.lastName && <span className="text-xs text-red-600">Le nom est requis</span>}
            </div>
            <div className="form-field">
                <label htmlFor="child-birthDay">Date et heure de naissance</label>
                <div className="flex items-center gap-2">
                    <input type="date" id="child-birthDay"
                    {...register("birthDay", { required: true })} />
                    <input type="time" id="child-birthTime" 
                    {...register("birthTime", { required: true })} />
                </div>  
                {errors.birthDay && <span className="text-xs text-red-600">La date de naissance est requise</span>}
                {errors.birthTime && <span className="text-xs text-red-600">L'heure de naissance est requise</span>}
            </div>
            <button type="submit">
                Enregistrer
            </button>
        </form>
    </article>
  )
}

export default DeclarationEdit