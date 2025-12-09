import {RegisterForm} from "@/components/register-form.tsx";


export default function RegisterPage() {
    return (
        <section className="">
            <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
                <div className="w-full max-w-lg">
                    <RegisterForm />
                </div>
            </div>
        </section>
    )
}