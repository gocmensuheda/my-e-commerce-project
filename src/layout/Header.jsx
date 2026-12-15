import { Mail, Phone } from 'lucide-react'
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
} from 'react-icons/fa'

export default function Header() {
    return (
        <header className="w-full bg-white text-[#252B42]">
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
        </header>
    )
}
