import { useForm, type SubmitHandler } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useState } from "react"
import { Navigate, useLocation, useNavigate } from "react-router"
import { useAuthContext } from "../context/AuthContextProvider"

const REQUIRED_FIELD = "Ce champ est requis"

const schema = yup
  .object({
    email: yup.string().email("Veuillez entrer un email valide").required(REQUIRED_FIELD),
    password: yup.string().required(REQUIRED_FIELD),
  })
  .required()

type LoginForm = yup.InferType<typeof schema>

const DEFAULT_PAGE = "/private/declarations"

function Login() {
    const { isAuthenticated, login } = useAuthContext();
    const navigate = useNavigate();
    const location = useLocation();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({ resolver: yupResolver(schema) })
    const [error, setError] = useState("")

    // la page demandée avant la redirection vers /login (voir RequireAuth)
    const from = location.state?.from ?? DEFAULT_PAGE;

    const onSubmit: SubmitHandler<LoginForm> = async ({ email, password }) => {
        setError("");
        try {
            const ok = await login(email, password);
            if (ok) {
                navigate(from, { replace: true });
            } else {
                // message volontairement vague : on ne dit pas si c'est l'email ou le mot de passe qui est faux
                setError("Email ou mot de passe incorrect");
            }
        } catch {
            setError("Impossible de joindre le serveur. Réessayez plus tard.");
        }
    }

    // déjà connecté : inutile d'afficher le formulaire
    if (isAuthenticated) {
        return <Navigate to={DEFAULT_PAGE} replace />;
    }

  return (
    <section className="container mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
      <article className="bg-white shadow-md rounded-md p-6 w-full max-w-md">
        <h1 className="mb-1 text-xl font-bold">Connexion</h1>
        <p className="mb-3 text-sm text-gray-600">Accès réservé aux agents de l'état civil.</p>

        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-field">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Entrez votre email" autoComplete="username"
                {...register("email")} />
                {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
            </div>
            <div className="form-field">
                <label htmlFor="password">Mot de passe</label>
                <input type="password" id="password" placeholder="Entrez votre mot de passe" autoComplete="current-password"
                {...register("password")} />
                {errors.password && <span className="text-xs text-red-600">{errors.password.message}</span>}
            </div>

            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Connexion..." : "Se connecter"}
            </button>
        </form>
      </article>
    </section>
  )
}

export default Login
