import { cn } from "@/lib/utils"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useForm } from "@tanstack/react-form"
import FieldInfo from "@/components/FieldInfo"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { loginSchema } from "@/api/auth/schema"
import { useLogin } from "@/api/auth/mutation"
import { toast } from "sonner"
import {Link} from "react-router";

export function LoginForm({
                              className,
                              ...props
                          }: React.ComponentProps<"div">) {
    const loginMutation = useLogin()

    const form = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        validators: {
            onChange: loginSchema,
        },
        onSubmit: async ({ value }) => {
            await loginMutation.mutateAsync(value)
                .then(() => {
                    toast.success("Connexion réussie")
                })
                .catch(() => {
                    toast.error("Email ou mot de passe incorrect")
                })
        },
    })

    const isLoading = loginMutation.isPending || form.state.isSubmitting

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Se connecter</CardTitle>
                    <CardDescription>
                        Entrez vos identifiants pour accéder à votre compte
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            form.handleSubmit()
                        }}
                    >
                        <FieldGroup>
                            <form.Field
                                name="email"
                                children={(field) => (
                                    <>
                                        <Field>
                                            <FieldLabel htmlFor={field.name}>
                                                Email
                                            </FieldLabel>
                                            <Input
                                                id={field.name}
                                                name={field.name}
                                                type="email"
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) =>
                                                    field.handleChange(e.target.value)
                                                }
                                                disabled={isLoading}
                                                required
                                            />
                                        </Field>
                                        <FieldInfo field={field} />
                                    </>
                                )}
                            />
                            <form.Field
                                name="password"
                                children={(field) => (
                                    <>
                                        <Field>
                                            <div className="flex items-center">
                                                <FieldLabel htmlFor={field.name}>
                                                    Mot de passe
                                                </FieldLabel>
                                                <a
                                                    href="#"
                                                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                                >
                                                    Mot de passe oublié ?
                                                </a>
                                            </div>
                                            <Input
                                                id={field.name}
                                                name={field.name}
                                                type="password"
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) =>
                                                    field.handleChange(e.target.value)
                                                }
                                                disabled={isLoading}
                                                required
                                            />
                                        </Field>
                                        <FieldInfo field={field} />
                                    </>
                                )}
                            />
                            <Field>
                                <form.Subscribe
                                    selector={(state) => [state.canSubmit]}
                                    children={([canSubmit]) => (
                                        <Button
                                            type="submit"
                                            disabled={!canSubmit || isLoading}
                                            className="w-full"
                                        >
                                            {isLoading ? (
                                                <Spinner />
                                            ) : (
                                                "Se connecter"
                                            )}
                                        </Button>
                                    )}
                                />
                                <FieldDescription className="text-center">
                                    Pas encore de compte ?{" "}
                                    <Link to="/register" className="underline">
                                        Créer un compte
                                    </Link>
                                </FieldDescription>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}