import { useMutation } from "@tanstack/react-query"
import {authService} from "@/api/auth/service.ts";

export const useRegister = () =>
    useMutation({
        mutationFn: authService.register,
    })

export const useLogin = () =>
    useMutation({
        mutationFn: authService.login,
    })
