import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import api from '../api/axiosInstance'

export default function SignupPage() {
    const [roles, setRoles] = useState([]);
    const [rolesError, setRolesError] = useState("");
    const { register, handleSubmit, getValues, formState: { errors }, } = useForm({ defaultValues: { role_id: "3", }, })
    const onSubmit = (data) => {
        console.log(data)
    }
    useEffect(() =>{
        api.get("/roles")
        .then((response) => {
            setRoles(response.data);
            setRolesError("");
        }).catch((error) => {
            setRolesError(error.response?.data?.message ?? 'Roller yüklenemedi.')
        })

    }, [])

    return (
        <section className="flex flex-1 items-center justify-center bg-[#FAFAFA] px-4 py-12">
            <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-sm md:p-8">
                <header className="mb-8 text-center">
                    <h1 className="text-3xl! font-bold! text-[#252B42]!">Create Account</h1>
                    <p className="mt-2 text-sm text-[#737373]">Sign up for a new account</p>
                </header>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="name">Name</label>
                        <input id="name" type="text" {...register("name", {
                            required: "İsim alanı zorunludur.",
                            minLength: {
                                value: 3,
                                message: "İsim en az 3 karakter olmalıdır.",
                            },
                        })} />
                        {errors.name && <span>{errors.name.message}</span>}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="ornek@mail.com" {...register("email", { required: "e-mail zorunlu", pattern: { value: /^\S+@\S+\.\S+$/, message: "geçerli bir e-mail giriniz." }, },)} />
                        {errors.email && <span>{errors.email.message}</span>}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" placeholder="••••••••" {...register("password", {
                            required: "Şifre alanı zorunludur.",
                            pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                                message: "Şifre en az 8 karakter; büyük/küçük harf, sayı ve özel karakter içermelidir.",
                            },
                        })} />
                        {errors.password && <span>{errors.password.message}</span>}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="passwordConfirm">Confirm Password</label>
                        <input id="passwordConfirm" type="password" placeholder="••••••••" {...register("passwordConfirm", {
                            required: "Şifre tekrarı zorunludur.",
                            validate: (value) => value === getValues("password") || "Şifreler eşleşmiyor.",
                        })} />
                        {errors.passwordConfirm && <span>{errors.passwordConfirm.message}</span>}
                    </div>
                    <select id="role_id" name="role_id" defaultValue="3" className="h-12 w-full cursor-pointer rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]">
                        <option value="3">Customer</option>
                        <option value="2">Store</option>
                        <option value="1">Admin</option>
                    </select>

                    <button
                        type="submit"
                        className="h-12 rounded bg-[#23A6F0] font-bold text-white"
                    >
                        Sign Up
                    </button>
                </form>
            </div>
        </section>
    )
}