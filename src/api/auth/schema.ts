import { z} from "zod";

export const registerSchema = z.object({
    email: z.email({error:"Adresse email incorrect"}).max(100, {error: "Adresse email incorrect"}),
    password: z.string({error: "Mot de passe incorect"}).min(7, {error: "Mot de passe incorrect"}).max(100, {error: "Mot de passe incorrect"}),
})

export const loginSchema = z.object({
    email: z.email({error:"Email ou mot de passe incorrect"}).max(255, {error: "Email ou mot de passe incorrect"}),
    password: z.string({error:"Email ou mot de passe incorrect"})
})