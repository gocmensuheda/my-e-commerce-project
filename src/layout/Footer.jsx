import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
} from 'react-icons/fa'
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="w-full">
            <div className="bg-[#FAFAFA]">
                <div className="mx-auto flex w-full max-w-[1050px] flex-col items-start gap-6 px-9 py-8 md:flex-row md:items-center md:justify-between xl:px-0">
                    <Link to="/" className="text-2xl font-bold text-[#252B42]">
                        Bandage
                    </Link>
                    <div className="flex items-center gap-4 text-[#23A6F0]">
                        <a href="#facebook" aria-label="Facebook"><FaFacebookF className="h-4 w-4" /></a>
                        <a href="#instagram" aria-label="Instagram"><FaInstagram className="h-4 w-4" /></a>
                        <a href="#twitter" aria-label="Twitter"><FaTwitter className="h-4 w-4" /></a>
                    </div>
                </div>
            </div>
            <div className="bg-white">
                <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-8 px-9 py-12 text-left text-[#737373] lg:flex-row lg:justify-between lg:gap-6 xl:px-0">
                    <section>
                        <h2 className="mb-4! text-sm! font-bold! leading-5! text-[#252B42]!">Company Info</h2>
                        <ul className="flex flex-col gap-3 text-sm">
                            <li><Link to="/">About Us</Link></li>
                            <li><Link to="/">Careers</Link></li>
                            <li><Link to="/">We are hiring</Link></li>
                            <li><Link to="/">Blog</Link></li>
                        </ul>
                    </section>
                    <section>
                        <h2 className="mb-4! text-sm! font-bold! leading-5! text-[#252B42]!">Legal</h2>
                        <ul className="flex flex-col gap-3 text-sm">
                            <li><Link to="/">About Us</Link></li>
                            <li><Link to="/">Careers</Link></li>
                            <li><Link to="/">We are hiring</Link></li>
                            <li><Link to="/">Blog</Link></li>
                        </ul>
                    </section>
                    <section>
                        <h2 className="mb-4! text-sm! font-bold! leading-5! text-[#252B42]!">Features</h2>
                        <ul className="flex flex-col gap-3 text-sm">
                            <li><Link to="/">Business Marketing</Link></li>
                            <li><Link to="/">User Analytic</Link></li>
                            <li><Link to="/">Live Chat</Link></li>
                            <li><Link to="/">Unlimited Support</Link></li>
                        </ul>
                    </section>
                    <section>
                        <h2 className="mb-4! text-sm! font-bold! leading-5! text-[#252B42]!">Resources</h2>
                        <ul className="flex flex-col gap-3 text-sm">
                            <li><Link to="/">IOS &amp; Android</Link></li>
                            <li><Link to="/">Watch a Demo</Link></li>
                            <li><Link to="/">Customers</Link></li>
                            <li><Link to="/">API</Link></li>
                        </ul>
                    </section>
                    <section className="w-full lg:max-w-[260px]">
                        <h2 className="mb-4! text-sm! font-bold! leading-5! text-[#252B42]!">Get In Touch</h2>
                        <form className="flex h-12 w-full max-w-[320px]">
                            <label htmlFor="footer-email" className="sr-only">Your Email</label>
                            <input
                                id="footer-email"
                                type="email"
                                placeholder="Your Email"
                                className="min-w-0 flex-1 rounded-l border border-[#E6E6E6] bg-[#F9F9F9] px-4 text-sm text-[#737373] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
                            />
                            <button type="submit" className="shrink-0 rounded-r border border-[#23A6F0] bg-[#23A6F0] px-4 text-sm font-semibold text-white">
                                Subscribe
                            </button>
                        </form>
                        <p className="mt-2! text-xs text-[#737373]">Lorem ipsum dolor sit amet.</p>
                    </section>
                </div>
            </div>
            <div className="bg-[#FAFAFA]">
                <div className="mx-auto w-full max-w-[1050px] px-9 py-6 text-center text-sm font-semibold text-[#737373] lg:text-left xl:px-0">
                    <p>Made With Love By Finland All Right Reserved</p>
                </div>
            </div>
        </footer>
    )
}