import {loginSchema, type registerSchema} from "@/api/auth/schema.ts";
import {z} from "zod";

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type LoginResponse = {
    success: boolean
    token: string
}
