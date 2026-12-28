import { useForm, useWatch } from "react-hook-form";
import { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import api from '../api/axiosInstance'

function isValidIban(value) {
    const iban = value.replace(/\s/g, "").toUpperCase()
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false

    const rearrangedIban = `${iban.slice(4)}${iban.slice(0, 4)}`
    const numericIban = rearrangedIban.replace(/[A-Z]/g, (letter) =>
        String(letter.charCodeAt(0) - 55)
    )
    let remainder = 0

    for (const digit of numericIban) {
        remainder = (remainder * 10 + Number(digit)) % 97
    }

    return remainder === 1
}

export default function SignupPage() {
    const history = useHistory();
    const [roles, setRoles] = useState([]);
    const [rolesError, setRolesError] = useState("");
    const [submitError, setSubmitError] = useState("");
    const { register, handleSubmit, getValues, setValue, control, formState: { errors, isSubmitting }, } = useForm({ defaultValues: { role_id: "3", }, })
    const selectedRoleId = useWatch({ control, name: "role_id" })
    const isStore = String(selectedRoleId) === "2";
    const onSubmit = async (data) => {
        const payload = {
            name: data.name.trim(),
            email: data.email.trim(),
            password: data.password,
            role_id: Number(data.role_id),
            ...(isStore ? {
                store: {
                    name: data.store.name.trim(),
                    phone: data.store.phone.trim(),
                    tax_no: data.store.tax_no.trim(),
                    bank_account: data.store.bank_account.trim(),
                },
            }
                : {}),
        }
        try {
            if (submitError) setSubmitError("");
            await api.post("/signup", payload);
            toast.warn("Hesabınızı etkinleştirmek için e-postadaki bağlantıya tıklayın!");
            history.goBack();
        } catch (err) {
            const code = err.response?.data?.code;
            if (code === "23505" || err.response?.status === 409) {
                setSubmitError("Bu e-posta veya kullanıcı adı zaten kayıtlı.");
                return;
            }
            setSubmitError(err.response?.data?.message || "Kayıt sırasında bir hata oluştu.");
        }
    }

    useEffect(() => {
        api.get("/roles")
            .then((response) => {
                setRoles(response.data);
                const customerRole = response.data.find((role) => role.code === "customer");
                if (customerRole) {
                    setValue("role_id", String(customerRole.id));
                    setRolesError("");
                } else {
                    setRolesError("Customer rolü bulunamadı.");
                }
            }).catch((error) => {
                setRolesError(error.response?.data?.message ?? 'Roller yüklenemedi.')
            })
    }, [setValue])

    return (
            <section className="flex flex-1 items-center justify-center bg-[#FAFAFA] px-4 py-12">
                <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-sm md:p-8">
                    <header className="mb-8 text-center">
                        <h1 className="text-3xl! font-bold! text-[#252B42]!">Create Account</h1>
                        <p className="mt-2 text-sm text-[#737373]">Sign up for a new account</p>
                    </header>

                    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-sm font-medium text-[#252B42]">Name</label>
                            <input id="name" type="text" className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]" {...register("name", {
                                required: "İsim alanı zorunludur.",
                                minLength: {
                                    value: 3,
                                    message: "İsim en az 3 karakter olmalıdır.",
                                },
                            })} />
                            {errors.name && <span className="text-xs text-red-600">{errors.name.message}</span>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm font-medium text-[#252B42]">Email</label>
                            <input type="email" id="email" placeholder="ornek@mail.com" className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]" {...register("email", { required: "e-mail zorunlu", pattern: { value: /^\S+@\S+\.\S+$/, message: "geçerli bir e-mail giriniz." }, },)} />
                            {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="password" className="text-sm font-medium text-[#252B42]">Password</label>
                            <input id="password" type="password" placeholder="••••••••" className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]" {...register("password", {
                                required: "Şifre alanı zorunludur.",
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                                    message: "Şifre en az 8 karakter; büyük/küçük harf, sayı ve özel karakter içermelidir.",
                                },
                            })} />
                            {errors.password && <span className="text-xs text-red-600">{errors.password.message}</span>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="passwordConfirm" className="text-sm font-medium text-[#252B42]">Confirm Password</label>
                            <input id="passwordConfirm" type="password" placeholder="••••••••" className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]" {...register("passwordConfirm", {
                                required: "Şifre tekrarı zorunludur.",
                                validate: (value) => value === getValues("password") || "Şifreler eşleşmiyor.",
                            })} />
                            {errors.passwordConfirm && <span className="text-xs text-red-600">{errors.passwordConfirm.message}</span>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="role_id" className="text-sm font-medium text-[#252B42]">Role</label>
                            <select
                                id="role_id"
                                className="h-12 w-full cursor-pointer rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                                {...register("role_id", { required: "Rol seçimi zorunludur." })}
                            >
                                {roles.map((role) => (
                                    <option key={role.id} value={role.id}>{role.name}</option>
                                ))}
                            </select>
                            {errors.role_id && <span className="text-xs text-red-600">{errors.role_id.message}</span>}
                            {rolesError && <span role="alert" className="text-xs text-red-600">{rolesError}</span>}
                        </div>
                        {isStore && (
                            <div className="flex flex-col gap-5">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="store-name" className="text-sm font-medium text-[#252B42]">Store Name</label>
                                    <input
                                        id="store-name"
                                        type="text"
                                        className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                                        {...register("store.name", {
                                            required: "Mağaza adı zorunludur.",
                                            minLength: {
                                                value: 3,
                                                message: "Mağaza adı en az 3 karakter olmalıdır.",
                                            },
                                        })}
                                    />
                                    {errors.store?.name && <span className="text-xs text-red-600">{errors.store.name.message}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="store-phone" className="text-sm font-medium text-[#252B42]">Store Phone</label>
                                    <input
                                        id="store-phone"
                                        type="tel"
                                        inputMode="tel"
                                        placeholder="05XXXXXXXXX"
                                        className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                                        {...register("store.phone", {
                                            required: "Telefon numarası zorunludur.",
                                            pattern: {
                                                value: /^(?:\+90|0)?[2-5]\d{9}$/,
                                                message: "Geçerli bir Türkiye telefon numarası girin.",
                                            },
                                        })}
                                    />
                                    {errors.store?.phone && <span className="text-xs text-red-600">{errors.store.phone.message}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="store-tax-no" className="text-sm font-medium text-[#252B42]">Store Tax ID</label>
                                    <input
                                        id="store-tax-no"
                                        type="text"
                                        placeholder="T1234V123456"
                                        maxLength={12}
                                        className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                                        {...register("store.tax_no", {
                                            required: "Vergi numarası zorunludur.",
                                            pattern: {
                                                value: /^T\d{4}V\d{6}$/,
                                                message: "Vergi numarası TXXXXVXXXXXX biçiminde olmalıdır.",
                                            },
                                        })}
                                    />
                                    {errors.store?.tax_no && <span className="text-xs text-red-600">{errors.store.tax_no.message}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="store-bank-account" className="text-sm font-medium text-[#252B42]">Store Bank Account (IBAN)</label>
                                    <input
                                        id="store-bank-account"
                                        type="text"
                                        inputMode="text"
                                        placeholder="TR000000000000000000000000"
                                        autoCapitalize="characters"
                                        className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                                        {...register("store.bank_account", {
                                            required: "IBAN zorunludur.",
                                            setValueAs: (value) => value.replace(/\s/g, "").toUpperCase(),
                                            validate: (value) =>
                                                isValidIban(value) || "Geçerli bir IBAN girin.",
                                        })}
                                    />
                                    {errors.store?.bank_account && <span className="text-xs text-red-600">{errors.store.bank_account.message}</span>}
                                </div>
                            </div>
                        )}

                        {submitError && (
                            <p className="text-sm text-red-600" role="alert">
                                {submitError}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex h-12 items-center justify-center gap-2 rounded bg-[#23A6F0] font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting && (
                                <span
                                    aria-hidden="true"
                                    className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                                />
                            )}
                            {isSubmitting ? "Signing up..." : "Sign Up"}
                        </button>
                    </form>
                </div>
            </section>
    )
}