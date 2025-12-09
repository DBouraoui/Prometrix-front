
import {API_URL} from "@/lib/utils.ts";
import type {LoginInput, RegisterInput} from "@/api/auth/type.ts";
import axios from "axios"

export const authService = {
    register: (data: RegisterInput)=> axios.post(`${API_URL}/register`, data).then(r =>r.data),
    login: (data: LoginInput) => axios.post(`${API_URL}/login`, data).then(r =>r.data),
}