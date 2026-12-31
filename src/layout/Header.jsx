import { Heart, LogOut, Mail, Menu, Phone, Search, ShoppingCart, UserRound, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
} from 'react-icons/fa'
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Gravatar from "react-gravatar";
import { setUser } from "../redux/actions/clientActions";

export default function Header() {
    const user = useSelector((state) => state.client.user);
    const dispatch = useDispatch();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);

    const handleLogout = () => {
        localStorage.removeItem("token");
        dispatch(setUser({}));
        setIsUserMenuOpen(false);
        window.location.assign("/");
    };

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setIsUserMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsUserMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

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
                        <button
                            type="button"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setIsMenuOpen((open) => !open)}
                        >
                            {isMenuOpen
                                ? <X aria-hidden="true" className="h-6 w-6" />
                                : <Menu aria-hidden="true" className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                <nav aria-label="Primary navigation" className="mt-4 w-full md:mt-0 md:w-auto">
                    <ul
                        id="mobile-navigation"
                        className={`${isMenuOpen ? 'flex' : 'hidden'} flex-col items-center gap-8 py-4 text-3xl text-[#737373] md:hidden`}
                    >
                        <li>
                            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        </li>
                        <li>
                            <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                        </li>
                        <li>
                            <Link to="/" onClick={() => setIsMenuOpen(false)}>Product</Link>
                        </li>
                        <li>
                            <Link to="/team" onClick={() => setIsMenuOpen(false)}>Team</Link>
                        </li>
                        <li>
                            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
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
                            <Link to="/about">About</Link>
                        </li>
                        <li>
                            <Link to="/">Blog</Link>
                        </li>
                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>
                        <li>
                            <Link to="/team">Team</Link>
                        </li>
                    </ul>
                </nav>

                <div className="mt-4 flex items-center gap-3 md:mt-0 md:ml-auto">
                    {user?.email ? (
                        <div ref={userMenuRef} className="group relative flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                                aria-expanded={isUserMenuOpen}
                                aria-haspopup="menu"
                                className="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                            >
                                <span className="h-8 w-8 overflow-hidden rounded-full border border-slate-200">
                                    <Gravatar
                                        email={user.email}
                                        size={32}
                                        default="identicon"
                                        className="h-8 w-8 object-cover"
                                    />
                                </span>
                                <span className="text-sm font-medium">{user.name || user.email}</span>
                            </button>

                            <div
                                role="menu"
                                className={`absolute right-0 top-full z-30 mt-2 w-36 rounded-md border border-slate-200 bg-white py-1 shadow-lg transition-all duration-150 ${
                                    isUserMenuOpen
                                        ? "visible opacity-100"
                                        : "invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                                }`}
                            >
                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-medium text-red-500 hover:bg-red-50"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Çıkış Yap</span>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="hidden items-center gap-2 text-[#23A6F0] md:flex">
                            <UserRound aria-hidden="true" className="h-4 w-4" />
                            <Link to="/login" className="hover:underline">Login</Link>
                            <span>/</span>
                            <Link to="/signup" className="hover:underline">Register</Link>
                        </div>
                    )}

                    <div className="hidden items-center gap-2 text-[#23A6F0] md:flex">
                        <button type="button" aria-label="Search" className="ml-2">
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
            </div>
        </header>
    )
}