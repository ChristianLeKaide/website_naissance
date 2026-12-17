// Utilisateur connecté, tel qu'on le garde dans l'application : jamais de mot de passe ici
export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: "AGENT" | "ADMIN";
};
