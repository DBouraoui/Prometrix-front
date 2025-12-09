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
import { registerSchema } from "@/api/auth/schema"
import { useRegister } from "@/api/auth/mutation"
import { toast } from "sonner"
import {Link} from "react-router";

export function RegisterForm({
                                 className,
                                 ...props
                             }: React.ComponentProps<"div">) {
    const registerMutation = useRegister()

    const form = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        validators: {
            onChange: registerSchema,
        },
        onSubmit: async ({ value }) => {
            await registerMutation.mutateAsync(value)
                .then(() => {
                    toast.success("Inscription réussie")
                })
                .catch(() => {
                    toast.error("Erreur lors de l'inscription")
                })
        },
    })

    const isLoading = registerMutation.isPending || form.state.isSubmitting

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Créer un compte</CardTitle>
                    <CardDescription>
                        Entrez vos informations pour créer votre compte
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
                                            <FieldLabel htmlFor={field.name}>
                                                Mot de passe
                                            </FieldLabel>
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
                                                "M'inscrire"
                                            )}
                                        </Button>
                                    )}
                                />
                                <FieldDescription className="text-center">
                                    Vous avez déjà un compte ?{" "}
                                    <Link to="/login" className="underline">
                                        Se connecter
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