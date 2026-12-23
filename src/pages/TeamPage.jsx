import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import teamImage from '../assets/images/team.png'
import TeamCard from '../components/TeamCard'
import team from '../data/team'

export default function TeamPage() {
    return (
        <>
            <section className="w-full bg-white">
                <header className="mx-auto flex w-full max-w-[1050px] flex-col items-center px-6 py-12 text-center text-[#252B42] md:py-14">
                    <p className="text-xs font-bold tracking-wide">WHAT WE DO</p>
                    <h1 className="my-4! text-3xl! font-bold! leading-tight! text-[#252B42]! md:text-[40px]!">
                        Innovation tailored for you
                    </h1>
                    <nav aria-label="Breadcrumb">
                        <ol className="flex items-center gap-3 text-xs font-bold">
                            <li>
                                <Link to="/" className="text-[#252B42]">Home</Link>
                            </li>
                            <li aria-hidden="true" className="text-[#BDBDBD]">›</li>
                            <li aria-current="page" className="text-[#737373]">Team</li>
                        </ol>
                    </nav>
                </header>
            </section>
            <section className='bg-white py-12'>
                <div className='flex w-full flex-col gap-1 md:flex-row md:gap-2'>
                    <div className='w-full md:h-[430px] md:w-[60%]'>
                        <img src={teamImage} alt="team" className="h-[260px] w-full object-cover md:h-full" />
                    </div>
                    <div className='flex w-full flex-wrap gap-1 md:h-[430px] md:w-[40%]'>
                        <img src={teamImage} alt="team" className="h-[150px] w-[calc(50%-0.125rem)] object-cover md:h-[calc(50%-0.125rem)]" />
                        <img src={teamImage} alt="team" className="h-[150px] w-[calc(50%-0.125rem)] object-cover md:h-[calc(50%-0.125rem)]" />
                        <img src={teamImage} alt="team" className="h-[150px] w-[calc(50%-0.125rem)] object-cover md:h-[calc(50%-0.125rem)]" />
                        <img src={teamImage} alt="team" className="h-[150px] w-[calc(50%-0.125rem)] object-cover md:h-[calc(50%-0.125rem)]" />
                    </div>
                </div>

            </section>
            <section className='bg-white pt-20 pb-12 md:pt-16'>
                <div className='flex flex-col items-center justify-center gap-12'>
                    <p className='max-w-[240px] text-center text-[40px] font-bold leading-[1.25] text-[#252B42] md:max-w-none md:text-2xl'>
                        Meet Our Team
                    </p>
                    <div>
                        <ul className='mx-auto flex w-full max-w-[1050px] flex-col items-center gap-y-12 px-6 md:flex-row md:flex-wrap md:justify-center'>
                            {team.map((member) => (
                                <li className='w-full max-w-[320px] md:w-1/3 md:max-w-none md:px-2' key={member.id}>
                                    <TeamCard member={member} />

                                </li>
                            ))
                            }
                        </ul>

                    </div>
                </div>
            </section>
            <section className='bg-white pb-32 md:pb-16'>
                <div className='flex flex-col items-center gap-8 mt-18'>
                    <h2 className='text-[#252B42]! font-bold! text-center! text-3xl! md:text-2xl!'>Start your 14 days free trial</h2>
                    <p className='text-center text-[#737373]'>
                        Met minim Mollie non desert Alamo est sit cliquey dolor<br/>do met sent.
                        RELIT official consequent.
                    </p>
                    <button className='border p-4 rounded-md bg-[#23A6F0] text-white font-bold' type="button" >Try it free now</button>
                    <nav className='flex flex-row gap-4' aria-label="Social media">
                        <a className="text-[#55ACEE]" href="#twitter" aria-label="Twitter">
                            <FaTwitter className="h-7 w-7" aria-hidden="true" />
                        </a>
                        <a className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#395185] text-white" href="#facebook" aria-label="Facebook">
                            <FaFacebookF className="h-5 w-5" aria-hidden="true" />
                        </a>
                        <a className="text-black" href="#instagram" aria-label="Instagram">
                            <FaInstagram className="h-7 w-7" aria-hidden="true" />
                        </a>
                        <a className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#0A66C2] text-white" href="#linkedin" aria-label="LinkedIn">
                            <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
                        </a>
                    </nav>
                </div>
            </section>
        </>
    )
}
