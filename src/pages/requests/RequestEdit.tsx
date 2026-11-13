import { useForm, type SubmitHandler } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useState } from "react"
import { Link } from "react-router"
import { useRequestContext } from "../../context/RequestContextProvider"

const REQUIRED_FIELD = "Ce champ est requis"
const INVALID_EMAIL = "Veuillez entrer un email valide"

/*
schéma calqué sur la forme des demandes dans bouchon/db.json.
les champs générés automatiquement (_id, numéros, statut, date) n'y figurent pas :
l'utilisateur ne les saisit pas, on les ajoute au moment de l'envoi.
*/
const schema = yup
  .object({
    declarationType: yup.string().required(REQUIRED_FIELD),
    child: yup.object({
      firstName: yup.string().required(REQUIRED_FIELD),
      middleName: yup.string(),
      lastName: yup.string().required(REQUIRED_FIELD),
      gender: yup.string().required(REQUIRED_FIELD),
      birthDate: yup.string().required(REQUIRED_FIELD),
      birthTime: yup.string().required(REQUIRED_FIELD),
      birthPlace: yup.object({
        type: yup.string().required(REQUIRED_FIELD),
        name: yup.string().required(REQUIRED_FIELD),
        city: yup.string().required(REQUIRED_FIELD),
        country: yup.string().required(REQUIRED_FIELD),
      }).required(),
    }).required(),
    father: yup.object({
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      email: yup.string().email(INVALID_EMAIL).required(REQUIRED_FIELD),
      phone: yup.string().required(REQUIRED_FIELD),
    }).required(),
    mother: yup.object({
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      email: yup.string().email(INVALID_EMAIL).required(REQUIRED_FIELD),
      phone: yup.string().required(REQUIRED_FIELD),
    }).required(),
  })
  .required()

// le type du formulaire est déduit directement du schéma : une seule source de vérité
type RequestForm = yup.InferType<typeof schema>

const randomDigits = () => Math.floor(10000 + Math.random() * 90000)

function RequestEdit() {
    const { createRequest } = useRequestContext();
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<RequestForm>({ resolver: yupResolver(schema) })

    const [display, setDisplay] = useState("FORM")

    const onSubmit: SubmitHandler<RequestForm> = async (form) => {
        const today = new Date().toISOString().slice(0, 10); // format "AAAA-MM-JJ", comme dans les données
        try {
            const ok = await createRequest({
                ...form,
                _id: crypto.randomUUID(),
                declarationNumber: `DEC-${today.slice(0, 4)}-${randomDigits()}`,
                birthCertificateNumber: `ACT-${randomDigits()}`,
                status: "DRAFT",
                declarationDate: today,
            });
            if (ok) {
                reset();
                setDisplay("SUCCESS");
            } else {
                setDisplay("ERROR");
            }
        } catch {
            setDisplay("ERROR");
        }
    }

  return (
    <article className=" bg-white shadow-md rounded-md p-4 w-1/2 mx-auto">

      {display === "FORM" ? (
        <>
          <h1 className="mb-3 text-xl font-bold">Nouvelle demande</h1>
          <form onSubmit={handleSubmit(onSubmit)}>

            <div className="form-field">
                <label htmlFor="declarationType">Type de déclarant</label>
                <select id="declarationType" {...register("declarationType")}>
                    <option value="">Selectionner</option>
                    <option value="PARENT">Parent</option>
                    <option value="HOSPITAL">Hôpital</option>
                    <option value="AUTHORIZED_PERSON">Personne autorisée</option>
                </select>
                {errors.declarationType && <span className="text-xs text-red-600">{errors.declarationType.message}</span>}
            </div>

            {/*Informations sur l'enfant*/}
            <h3 className="border-b border-gray-300 mt-4">Informations de l'enfant</h3>
            <div className="form-field">
                <label htmlFor="child-gender">Sexe</label>
                <select id="child-gender" {...register("child.gender")}>
                    <option value="">Selectionner</option>
                    <option value="MALE">Masculin</option>
                    <option value="FEMALE">Féminin</option>
                </select>
                {errors.child?.gender && <span className="text-xs text-red-600">{errors.child.gender.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-firstName">Prénom</label>
                    <input type="text" id="child-firstName" placeholder="Entrez le Prénom de l'enfant"
                    {...register("child.firstName")} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-middleName">Deuxième prénom (facultatif)</label>
                    <input type="text" id="child-middleName" placeholder="Entrez le deuxième prénom"
                    {...register("child.middleName")} />
                  </div>
                </div>
                {errors.child?.firstName && <span className="text-xs text-red-600">{errors.child.firstName.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="child-lastName">Nom</label>
                <input type="text" id="child-lastName" placeholder="Entrez le Nom de l'enfant"
                {...register("child.lastName")} />
                {errors.child?.lastName && <span className="text-xs text-red-600">{errors.child.lastName.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="child-birthDate">Date et heure de naissance</label>
                <div className="flex items-center gap-2">
                    <input type="date" id="child-birthDate"
                    {...register("child.birthDate")} />
                    <input type="time" id="child-birthTime"
                    {...register("child.birthTime")} />
                </div>
                {errors.child?.birthDate && <span className="text-xs text-red-600">{errors.child.birthDate.message}</span>}
                {errors.child?.birthTime && <span className="text-xs text-red-600">{errors.child.birthTime.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-birthPlace-type">Type de lieu</label>
                    <select id="child-birthPlace-type" {...register("child.birthPlace.type")}>
                        <option value="">Selectionner</option>
                        <option value="HOSPITAL">Hôpital</option>
                        <option value="MATERNITY">Maternité</option>
                        <option value="HOME">Domicile</option>
                    </select>
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-birthPlace-name">Nom du lieu</label>
                    <input type="text" id="child-birthPlace-name" placeholder="Ex : Hôpital Central"
                    {...register("child.birthPlace.name")} />
                  </div>
                </div>
                {errors.child?.birthPlace?.type && <span className="text-xs text-red-600">{errors.child.birthPlace.type.message}</span>}
                {errors.child?.birthPlace?.name && <span className="text-xs text-red-600">{errors.child.birthPlace.name.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-birthPlace-city">Ville</label>
                    <input type="text" id="child-birthPlace-city" placeholder="Entrez la ville"
                    {...register("child.birthPlace.city")} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="child-birthPlace-country">Pays</label>
                    <input type="text" id="child-birthPlace-country" placeholder="Entrez le pays"
                    {...register("child.birthPlace.country")} />
                  </div>
                </div>
                {errors.child?.birthPlace?.city && <span className="text-xs text-red-600">{errors.child.birthPlace.city.message}</span>}
                {errors.child?.birthPlace?.country && <span className="text-xs text-red-600">{errors.child.birthPlace.country.message}</span>}
            </div>

            {/*Informations sur le père*/}
            <h3 className="border-b border-gray-300 mt-4">Informations du père</h3>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="father-firstName">Prénom</label>
                    <input type="text" id="father-firstName" placeholder="Entrez le Prénom du père"
                    {...register("father.firstName")} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="father-lastName">Nom</label>
                    <input type="text" id="father-lastName" placeholder="Entrez le Nom du père"
                    {...register("father.lastName")} />
                  </div>
                </div>
                {errors.father?.firstName && <span className="text-xs text-red-600">{errors.father.firstName.message}</span>}
                {errors.father?.lastName && <span className="text-xs text-red-600">{errors.father.lastName.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="father-email">Email</label>
                    <input type="email" id="father-email" placeholder="Entrez l'email du père"
                    {...register("father.email")} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="father-phone">Téléphone</label>
                    <input type="tel" id="father-phone" placeholder="Entrez le téléphone du père"
                    {...register("father.phone")} />
                  </div>
                </div>
                {errors.father?.email && <span className="text-xs text-red-600">{errors.father.email.message}</span>}
                {errors.father?.phone && <span className="text-xs text-red-600">{errors.father.phone.message}</span>}
            </div>

            {/*Informations sur la mère*/}
            <h3 className="border-b border-gray-300 mt-4">Informations de la mère</h3>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="mother-firstName">Prénom</label>
                    <input type="text" id="mother-firstName" placeholder="Entrez le Prénom de la mère"
                    {...register("mother.firstName")} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="mother-lastName">Nom</label>
                    <input type="text" id="mother-lastName" placeholder="Entrez le Nom de la mère"
                    {...register("mother.lastName")} />
                  </div>
                </div>
                {errors.mother?.firstName && <span className="text-xs text-red-600">{errors.mother.firstName.message}</span>}
                {errors.mother?.lastName && <span className="text-xs text-red-600">{errors.mother.lastName.message}</span>}
            </div>
            <div className="form-field">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col flex-1">
                    <label htmlFor="mother-email">Email</label>
                    <input type="email" id="mother-email" placeholder="Entrez l'email de la mère"
                    {...register("mother.email")} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <label htmlFor="mother-phone">Téléphone</label>
                    <input type="tel" id="mother-phone" placeholder="Entrez le téléphone de la mère"
                    {...register("mother.phone")} />
                  </div>
                </div>
                {errors.mother?.email && <span className="text-xs text-red-600">{errors.mother.email.message}</span>}
                {errors.mother?.phone && <span className="text-xs text-red-600">{errors.mother.phone.message}</span>}
            </div>

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Enregistrement..." : "Enregistrer"}
            </button>
          </form>
        </>
      ) : null}

      {display === "ERROR" ? (
        <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h2 className="text-2xl font-bold mb-4">Une erreur est survenue</h2>
        <p className="mb-4">Vérifiez que le serveur est lancé, puis réessayez.</p>
        <button type="button" onClick={() => setDisplay("FORM")}
          className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white py-2 px-4 rounded-md">
          Revenir au formulaire
        </button>
      </article>
      ) : null}

      {display === "SUCCESS" ? (
        <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h2 className="text-2xl font-bold mb-4">Demande enregistrée avec succès</h2>
        <Link to="/private/requests" className=" border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white py-2 px-4 rounded-md">
          Afficher les demandes
        </Link>
      </article>
      ) : null}
    </article>
  )
}

export default RequestEdit
