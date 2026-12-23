import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'

export default function TeamCard({ member }) {
    return (
        <article className="w-full text-center">
            <img src={member.image} alt="" className="block aspect-[4/3] w-full object-cover" />
            <div className="mt-6 flex flex-col items-center">
                <h3 className="text-base font-bold leading-6 text-[#252B42]">{member.name}</h3>
                <p className="mt-2 text-sm font-bold leading-5 text-[#737373]">{member.profession}</p>
                <nav aria-label={`${member.name} social media`} className="mt-4 flex items-center justify-center gap-5 text-[#23A6F0]">
                    <a href="#facebook" aria-label="Facebook">
                        <FaFacebookF className="h-6 w-6" />
                    </a>
                    <a href="#instagram" aria-label="Instagram">
                        <FaInstagram className="h-6 w-6" />
                    </a>
                    <a href="#twitter" aria-label="Twitter">
                        <FaTwitter className="h-6 w-6" />
                    </a>
                </nav>
            </div>
        </article>
    )
}
