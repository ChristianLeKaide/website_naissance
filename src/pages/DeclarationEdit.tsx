import { useForm, type SubmitHandler } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import type { Declaration } from "../types/Declaration"
import { save } from "../services"
import { useState } from "react"
import { Link } from "react-router"

const REQUIRED_FIELD = "Ce champ est requis"
const schema = yup
  .object({
    declarationNumber: yup.string(),
    picture: yup.string(),
    status: yup.string().required(REQUIRED_FIELD).default("New"),
    comments: yup.string(),
    declarationDate: yup.string().required(REQUIRED_FIELD).default(`${new Date().toLocaleString("fr-FR")}`),
    father: yup.object({
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      gender: yup.string().required(REQUIRED_FIELD),
      email: yup.string().email("Veuillez entrer un email valide").required(REQUIRED_FIELD),
      phone: yup.string().required(REQUIRED_FIELD),
      address: yup.string().required(REQUIRED_FIELD),
    }).required(),
    mother: yup.object({
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      gender: yup.string().required(REQUIRED_FIELD),
      email: yup.string().email("Veuillez entrer un email valide").required(REQUIRED_FIELD),
      phone: yup.string().required(REQUIRED_FIELD),
      address: yup.string().required(REQUIRED_FIELD),
    }).required(),
    child: yup.object({
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      gender: yup.string().required(REQUIRED_FIELD),
      birthDay: yup.string().required(REQUIRED_FIELD),
      birthTime: yup.string().required(REQUIRED_FIELD),
      birthPlace: yup.object({
      name: yup.string().required(REQUIRED_FIELD),
      address: yup.string().required(REQUIRED_FIELD),
    }).required(REQUIRED_FIELD),
    }).required()
  })
  .required()
function DeclarationEdit() {

    const {register,handleSubmit,reset,formState: { errors },} = useForm<Declaration>({ resolver: yupResolver(schema) })

    const [display, setDisplay] = useState("FORM")

    const onSubmit: SubmitHandler<Declaration> = async (result) => {
        try {
            const { ok } = await save("declarations", result);
            if (ok) {
                reset();
                setDisplay("SUCCESS");
            } else {
                setDisplay("ERROR"); // état à créer, pas encore géré dans ce composant
            }
        } catch {
            setDisplay("ERROR");
        }
    }


  return (
    <article className=" bg-white shadow-md rounded-md p-4 w-1/2 mx-auto">

      {display === "FORM" ? (
        <>
          <h1 className="mb-3 text-xl font-bold">Déclarer une naissance</h1>
          <form action="" onSubmit={handleSubmit(onSubmit)}>

          {/*Informations sur l'enfant*/}
            <h3 className="border-b border-gray-300">Informations de l'enfant</h3>
            <div className="form-field">

                <label htmlFor="child-gender">Sexe</label>
                <select id="child-gender" {...register("child.gender")}>
                    <option value="male">Selectionner</option>
                    <option value="male">Masculin</option>
                    <option value="female">Féminin</option>
                </select>
                {errors.child?.gender && <span className="text-xs text-red-600">{errors.child.gender.message}</span>}
            </div>
            <div className="form-field">

                <label htmlFor="child-firstName">Prénom</label>
                <input type="text" id="child-firstName" placeholder="Entrez le Prénom de l'enfant"
                {...register("child.firstName")} />
                {errors.child?.firstName && <span className="text-xs text-red-600">{errors.child.firstName.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="child-lastName">Nom</label>
                <input type="text" id="child-lastName" placeholder="Entrez le Nom de l'enfant"
                {...register("child.lastName")} />
                {errors.child?.lastName && <span className="text-xs text-red-600">{errors.child.lastName.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="child-birthDay">Date et heure de naissance</label>
                <div className="flex items-center gap-2">
                    <input type="date" id="child-birthDay"
                    {...register("child.birthDay")} />
                    <input type="time" id="child-birthTime" 
                    {...register("child.birthTime")} />
                </div>  
                {errors.child?.birthDay && <span className="text-xs text-red-600">{errors.child.birthDay.message}</span>}
                {errors.child?.birthTime && <span className="text-xs text-red-600">{errors.child.birthTime.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-birthPlace-name">Lieu de naissance</label>
                    <input type="text" id="child-birthPlace-name" placeholder="Entrez le lieu de naissance"
                    {...register("child.birthPlace.name")} />
                  </div>
                  <div className="flex flex-col flex-1">
                  <label htmlFor="child-birthPlace-address">Adresse</label>
                    <input type="tel" id="child-birthPlace-address" placeholder="Entrez l'adresse du lieu de naissance"
                   {...register("child.birthPlace.address")} />
                  </div>
                </div>  
                {errors.child?.birthPlace?.name && <span className="text-xs text-red-600">{errors.child.birthPlace.name.message}</span>}
                {errors.child?.birthPlace?.address && <span className="text-xs text-red-600">{errors.child.birthPlace.address.message}</span>}
            </div>

            {/*Informations sur le père*/}
            <h3 className="border-b border-gray-300 mt-4">Informations du père</h3>
            <div className="form-field">

                <label htmlFor="father-gender">Sexe</label>
                <select id="father-gender" {...register("father.gender")}>
                    <option value="">Selectionner</option>
                    <option value="male">Masculin</option>
                    <option value="female">Féminin</option>
                </select>
                {errors.father?.gender && <span className="text-xs text-red-600">{errors.father.gender.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="father-firstName">Prénom</label>
                <input type="text" id="father-firstName" placeholder="Entrez le Prénom du père"
                {...register("father.firstName")} />
                {errors.father?.firstName && <span className="text-xs text-red-600">{errors.father.firstName.message}</span>}
            </div>
            <div className="form-field">

                <label htmlFor="father-lastName">Nom</label>
                <input type="text" id="father-lastName" placeholder="Entrez le Nom du père"
                {...register("father.lastName")} />
                {errors.father?.lastName && <span className="text-xs text-red-600">{errors.father.lastName.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex justify-between items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="father-email">Email</label>
                    <input type="email" id="father-email" placeholder="Entrez l'email du père"
                    {...register("father.email")} />
                  </div>
                  <div className="flex flex-col flex-1">
                  <label htmlFor="father-phone">Téléphone</label>
                    <input type="tel" id="father-phone" placeholder="Entrez le numéro de téléphone du père"
                   {...register("father.phone")} />
                  </div>
                  <div className="flex flex-col flex-1">
                  <label htmlFor="father-address">Adresse</label>
                    <input type="text" id="father-address" placeholder="Entrez l'adresse du père"
                   {...register("father.address")} />
                  </div>
                </div>  
                {errors.father?.email && <span className="text-xs text-red-600">{errors.father.email.message}</span>}
                {errors.father?.phone && <span className="text-xs text-red-600">{errors.father.phone.message}</span>}
                {errors.father?.address && <span className="text-xs text-red-600">{errors.father.address.message}</span>}
            </div>

            {/*Informations sur la mère */}
            <h3 className="border-b border-gray-300 mt-4">Informations de la mère</h3>
            <div className="form-field">

                <label htmlFor="mother-gender">Sexe</label>
                <select id="mother-gender" {...register("mother.gender")}>
                    <option value="">Selectionner</option>
                    <option value="male">Masculin</option>
                    <option value="female">Féminin</option>
                </select>
                {errors.mother?.gender && <span className="text-xs text-red-600">{errors.mother.gender.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="mother-firstName">Prénom</label>
                <input type="text" id="mother-firstName" placeholder="Entrez le Prénom de la mère"
                {...register("mother.firstName")} />
                {errors.mother?.firstName && <span className="text-xs text-red-600">{errors.mother.firstName.message}</span>}
            </div>
            <div className="form-field">

                <label htmlFor="mother-lastName">Nom</label>
                <input type="text" id="mother-lastName" placeholder="Entrez le Nom de la mère"
                {...register("mother.lastName")} />
                {errors.mother?.lastName && <span className="text-xs text-red-600">{errors.mother.lastName.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex justify-between items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="mother-email">Email</label>
                    <input type="email" id="mother-email" placeholder="Entrez l'email de la mère"
                    {...register("mother.email")} />
                  </div>
                  <div className="flex flex-col flex-1">
                  <label htmlFor="mother-phone">Téléphone</label>
                    <input type="tel" id="mother-phone" placeholder="Entrez le numéro de téléphone de la mère"
                   {...register("mother.phone")} />
                  </div>
                  <div className="flex flex-col flex-1">
                  <label htmlFor="mother-address">Adresse</label>
                    <input type="text" id="mother-address" placeholder="Entrez l'adresse de la mère"
                   {...register("mother.address")} />
                  </div>
                </div>  
                {errors.mother?.email && <span className="text-xs text-red-600">{errors.mother.email.message}</span>}
                {errors.mother?.phone && <span className="text-xs text-red-600">{errors.mother.phone.message}</span>}
                {errors.mother?.address && <span className="text-xs text-red-600">{errors.mother.address.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="comments">Avez-vous quelque chose à ajouter ?</label>
                <input type="text" id="comments" placeholder="Entrez vos commentaires"
                {...register("comments")} />
                {errors.comments && <span className="text-xs text-red-600">{errors.comments.message}</span>}
            </div>
            <button type="submit">
                Enregistrer
            </button>
            {/* <pre>{JSON.stringify(errors, null, 2)}</pre> */}
      </form>
        </>
      ) : null}

      {display === "ERROR" ? (
        <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h2 className="text-2xl font-bold mb-4">Une erreur est survenue</h2>
        <p>Veuillez réessayer plus tard.</p>
      </article>
      ) : null}

      {display === "SUCCESS" ? (
        <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h2 className="text-2xl font-bold mb-4">Déclaration enregistrée avec succès</h2>
        <Link to="/private/declarations" className=" border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white py-2 px-4 rounded-md">
          Afficher les déclarations
        </Link>
      </article>
      ) : null}
    </article>
  )
}

export default DeclarationEdit