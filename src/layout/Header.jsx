import { Heart, Mail, Phone, Search, ShoppingCart, UserRound } from 'lucide-react'
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
} from 'react-icons/fa'
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="w-full bg-white text-[#252B42]">
            {/* üst kısım */}
            <div className="hidden h-8 w-full items-center justify-between bg-[#252B42] px-4 text-[10px] font-semibold text-white md:flex lg:px-8">
                <div className="flex items-center gap-4">
                    <a href="tel:2255550118" className="flex items-center gap-1.5">
                        <Phone className="h-3 w-3" />
                        <span>(225) 555-0118</span>
                    </a>
                    <a href="mailto:michelle.rivera@example.com" className="flex items-center gap-1.5">
                        <Mail className="h-3 w-3" />
                        <span>michelle.rivera@example.com</span>
                    </a>
                </div>
                <p>Follow Us and get a chance to win 80% off</p>
                <div className="flex items-center gap-2">
                    <span>Follow Us :</span>
                    <a href="#instagram" aria-label="Instagram"><FaInstagram className="h-3 w-3" /></a>
                    <a href="#youtube" aria-label="YouTube"><FaYoutube className="h-3 w-3" /></a>
                    <a href="#facebook" aria-label="Facebook"><FaFacebookF className="h-3 w-3" /></a>
                    <a href="#twitter" aria-label="Twitter"><FaTwitter className="h-3 w-3" /></a>
                </div>
            </div>
            {/* alt kısım */}
            <div className="flex w-full flex-col items-center px-9 py-4 md:flex-row md:flex-nowrap md:gap-x-6 md:px-4 lg:gap-x-[119px] lg:px-8">
                <div className="flex w-full items-center justify-between md:w-auto">
                    <Link to="/" className="text-2xl font-bold">
                        Bandage
                    </Link>
                    <div className="flex items-center gap-6 text-[#252B42] md:hidden">
                        <button type="button" aria-label="Search">
                            <Search aria-hidden="true" className="h-6 w-6" />
                        </button>
                        <Link to="/" aria-label="Cart">
                            <ShoppingCart aria-hidden="true" className="h-6 w-6" />
                        </Link>
                        <svg
                            aria-hidden="true"
                            className="h-6 w-6 md:hidden"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M3 6h18M7 12h14M11 18h10" />
                        </svg>
                    </div>
                </div>
                <nav aria-label="Primary navigation" className="mt-16 md:mt-0">
                    <ul className="flex flex-col items-center gap-8 text-3xl text-[#737373] md:hidden">
                        <li>
                            <Link to="/">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/">
                                Product
                            </Link>
                        </li>
                        <li>
                            <Link to="/">
                                Pricing
                            </Link>
                        </li>
                        <li>
                            <Link to="/">
                                Contact
                            </Link>
                        </li>
                    </ul>
                    <ul className="hidden items-center gap-6 text-sm text-[#252B42] md:flex">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/shop">Shop</Link>
                        </li>
                        <li>
                            <Link to="/">About</Link>
                        </li>
                        <li>
                            <Link to="/">Blog</Link>
                        </li>
                        <li>
                            <Link to="/">Contact</Link>
                        </li>
                        <li>
                            <Link to="/">Pages</Link>
                        </li>
                    </ul>
                </nav>
                <div className="hidden items-center gap-4 text-[#23A6F0] md:ml-auto md:flex">
                    <Link to="/" className="inline-flex items-center gap-1">
                        <UserRound aria-hidden="true" className="h-4 w-4" />
                        <span>Login / Register</span>
                    </Link>
                    <button type="button" aria-label="Search">
                        <Search aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <Link to="/" aria-label="Cart">
                        <ShoppingCart aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link to="/" aria-label="Favorites">
                        <Heart aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </header>
    )
}
