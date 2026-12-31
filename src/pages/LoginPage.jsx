import { useForm } from "react-hook-form";
import { loginUser } from "../redux/actions/thunk/clientThunk";
import { useDispatch } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";

export default function LoginPage() {
    const dispatch = useDispatch();
    const history = useHistory();
    const location = useLocation();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
            rememberMe: false,
        },
    });

    const onSubmit = async (data) => {
    const { email, password, rememberMe } = data;
    await dispatch(
            loginUser({ email, password }, rememberMe, () => {
                history.replace(location.state?.from || "/");
            })
        );
};

    return (
        <section className="flex flex-1 items-center justify-center bg-[#FAFAFA] px-4 py-12">
            <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-sm md:p-8">
                <header className="mb-8 text-center">
                    <h1 className="text-3xl! font-bold! text-[#252B42]!">Login</h1>
                    <p className="mt-2 text-sm text-[#737373]">Please sign in to your account</p>
                </header>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-[#252B42]">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                            {...register("email", {
                                required: "Email alanı zorunludur.",
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Geçerli bir email adresi giriniz.",
                                },
                            })}
                        />
                        {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-sm font-medium text-[#252B42]">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="********"
                            className="h-12 w-full rounded border border-[#DDDDDD] bg-white px-3 text-sm text-[#252B42] placeholder:text-[#9CA3AF] focus:border-[#23A6F0] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                            {...register("password", {
                                required: "şifre alanı zorunludur.",
                            })}
                        />
                        {errors.password && <span className="text-xs text-red-600">{errors.password.message}</span>}
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            id="rememberMe"
                            type="checkbox"
                            className="h-4 w-4 rounded border-[#DDDDDD] text-[#23A6F0] focus:ring-[#23A6F0]"
                            {...register("rememberMe")}
                        />
                        <label htmlFor="rememberMe" className="text-sm text-[#737373] cursor-pointer">Remember me</label>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-2 flex h-12 w-full items-center justify-center rounded bg-[#23A6F0] font-bold text-white transition-colors hover:bg-[#1a8ad4] disabled:opacity-50"
                    >
                        {isSubmitting ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </section>
    );
}
