import technologyImage from '../assets/images/technology.png'
import arrowImage from '../assets/images/Arrow 2.png'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Contact() {
    return (
        <>
            <section className='bg-white pt-6 pb-12 md:pt-0 md:pb-16'>
                <div className='mx-auto flex w-full max-w-[1050px] flex-col items-center gap-8 px-6 py-4 md:flex-row md:justify-between'>
                    <div className="flex w-full flex-col items-center gap-y-5 text-center text-[#252B42] md:w-[46%]">
                        <p className="text-sm font-bold tracking-wide">CONTACT US</p>
                        <h1 className="my-0! max-w-sm text-4xl! font-bold! leading-tight! text-[#252B42]! md:text-3xl!">
                            Get in touch today!
                        </h1>
                        <p className="max-w-md text-lg leading-7 text-[#737373] md:text-base md:leading-6">
                            We know how large objects will act, but things on a small scale just do not act that way.
                        </p>
                        <div className="flex flex-col gap-3 text-lg font-bold md:items-start md:text-sm">
                            <a href="tel:+451215215">Phone: +451 215 215</a>
                            <a href="tel:+451215215">Fax: +451 215 215</a>
                        </div>
                        <nav aria-label="Social media" className="flex items-center gap-6">
                            <a href="#twitter" aria-label="Twitter"><FaTwitter className="h-5 w-5" /></a>
                            <a href="#facebook" aria-label="Facebook"><FaFacebookF className="h-5 w-5" /></a>
                            <a href="#instagram" aria-label="Instagram"><FaInstagram className="h-5 w-5" /></a>
                            <a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn className="h-5 w-5" /></a>
                        </nav>
                    </div>
                    <div className="relative flex h-[470px] w-full max-w-[420px] items-center justify-center md:h-[430px] md:w-[50%]">
                        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE8E8] md:h-[300px] md:w-[300px]" />
                        <div aria-hidden="true" className="absolute left-0 top-[12%] h-12 w-12 rounded-full bg-[#FFE8E8]" />
                        <div aria-hidden="true" className="absolute right-[3%] top-[25%] h-2 w-2 rounded-full bg-[#977DF5]" />
                        <div aria-hidden="true" className="absolute right-0 top-[48%] h-4 w-4 rounded-full bg-[#FFE8E8]" />
                        <div aria-hidden="true" className="absolute bottom-[18%] left-[5%] h-2 w-2 rounded-full bg-[#977DF5]" />
                        <img
                            src={technologyImage}
                            alt="Family carrying shopping bags"
                            className="relative z-10 h-full w-full object-contain"
                        />
                    </div>
                </div>
            </section>
            <section className='bg-white py-12 md: py-16' aria-labelledby="office-heading">
                <div className='flex flex-col'>
                    <header className='flex flex-col items-center text-center text-[#252B42] font-bold gap-2 pb-4'>
                        <p className='text-sm md:text-xs'>VISIT OUR OFFICE</p>
                        <h2 className="text-[#252B42]! font-bold!" id="office-heading">We help small businesses<br /> with big ideas</h2>
                    </header>
                    <ul aria-label="Office contact options" className="flex flex-col items-center gap-4 md:flex-row md:justify-center">
                        <li className="w-full max-w-[330px] md:w-[260px] md:max-w-none md:flex-none">
                            <article className="flex w-full flex-col items-center gap-4 bg-white px-8 py-8 text-center text-[#252B42]">
                                <Phone aria-hidden="true" className="h-12 w-12 text-[#23A6F0]" />
                                <p className="text-sm">georgia.young@example.com</p>
                                <p className="text-sm">georgia.young@ple.com</p>
                                <h3 className="font-bold">Get Support</h3>
                                <button className="whitespace-nowrap rounded-md border border-[#23A6F0] bg-transparent px-5 py-3 text-sm font-bold text-[#23A6F0]" type="button">Submit Request</button>
                            </article>
                        </li>
                        <li className="w-full max-w-[330px] md:w-[260px] md:max-w-none md:flex-none">
                            <article className='bg-[#252B42] text-white flex flex-col items-center text-center w-full px-8 py-8 gap-4'>
                                <MapPin aria-hidden="true" className='h-16 w-16 text-[#23A6F0]' />
                                <p className="text-sm">georgia.young@example.com</p>
                                <p className="text-sm">georgia.young@ple.com</p>
                                <h3>Get Support</h3>
                                <button className="whitespace-nowrap rounded-md border border-[#23A6F0] bg-transparent px-5 py-3 text-sm font-bold text-[#23A6F0]" type="button">Submit Request</button>
                            </article>
                        </li>
                        <li className="w-full max-w-[330px] md:w-[260px] md:max-w-none md:flex-none">
                            <article className="flex w-full flex-col items-center gap-4 bg-white px-8 py-8 text-center text-[#252B42]">
                                <Mail aria-hidden="true" className="h-12 w-12 text-[#23A6F0]" />
                                <p className="text-sm">georgia.young@example.com</p>
                                <p className="text-sm">georgia.young@ple.com</p>
                                <h3 className="font-bold">Get Support</h3>
                                <button className="whitespace-nowrap rounded-md border border-[#23A6F0] bg-transparent px-5 py-3 text-sm font-bold text-[#23A6F0]" type="button">Submit Request</button>
                            </article>
                        </li>
                    </ul>
                </div>
            </section>
            <section className='bg-white px-6 py-16 md:py-20'>
                <div className='flex flex-col items-center gap-3 text-center'>
                    <img
                        src={arrowImage}
                        alt=""
                        aria-hidden="true"
                        className="mb-[-4px] h-12 w-12 object-contain"
                    />
                    <p className="text-xs font-bold text-[#252B42]">WE CAN'T WAIT TO MEET YOU</p>
                    <h2 className="my-0! text-4xl! font-bold! leading-tight! text-[#252B42]! md:text-5xl!">Let’s Talk</h2>
                    <button type="button" className="mt-3 rounded-md bg-[#23A6F0] px-8 py-3 text-sm font-bold text-white">Try it free now</button>
                </div>
            </section>

        </>
    )
}