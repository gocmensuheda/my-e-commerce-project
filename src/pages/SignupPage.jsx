export default function SignupPage() {
    return (
        <section className="flex flex-1 items-center justify-center bg-[#FAFAFA] px-4 py-12">
            <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-sm md:p-8">
                <header className="mb-8 text-center">
                    <h1 className="text-3xl! font-bold! text-[#252B42]!">Create Account</h1>
                    <p className="mt-2 text-sm text-[#737373]">Sign up for a new account</p>
                </header>

                <form className="flex flex-col gap-5">
                    
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name">Name</label>
                        <input id="name" name="name" type="text" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email">Email</label>
                        <input id="email" type="email" placeholder="ornek@mail.com" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" placeholder="••••••••" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="passwordConfirm">Confirm Password</label>
                        <input id="passwordConfirm" type="password" placeholder="••••••••" />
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