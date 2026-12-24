import { Link } from 'react-router-dom'
import shoppingImage from '../assets/images/about1.png'
import videoOverlayImage from '../assets/images/about2.png'
import TeamCard from '../components/TeamCard'
import team from '../data/team'

const companyStats = [
    { value: '15K', label: 'Happy Customers' },
    { value: '150K', label: 'Monthly Visitors' },
    { value: '15', label: 'Countries Worldwide' },
    { value: '100+', label: 'Top Partners' },
]

export default function AboutPage() {
    return (
        <>
            <section className="bg-white">
                <div className="mx-auto grid w-full max-w-[1050px] items-center gap-8 px-6 py-16 text-[#252B42] md:grid-cols-2 md:gap-10 md:py-8">
                    <div className="flex flex-col items-center text-center gap-4 md:items-start md:text-left">
                        <p className="mb-4 text-xs font-bold">ABOUT COMPANY</p>
                        <h1 className="my-0! text-4xl! font-bold! leading-tight! text-[#252B42]! md:text-[40px]!">
                            ABOUT US
                        </h1>
                        <p className="mt-5 max-w-md text-lg leading-7 text-[#737373] md:text-sm md:leading-6">
                            We know how large objects will act, but things on a small scale just do not act that way.
                        </p>
                        <Link
                            to="/contact"
                            className="mt-6 inline-flex h-12 items-center justify-center rounded bg-[#23A6F0] px-6 text-sm font-bold text-white"
                        >
                            Get Quote Now
                        </Link>
                    </div>

                    <div className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center">
                        <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-[#FFE8E8]" />
                        <div aria-hidden="true" className="absolute left-[2%] top-[8%] h-12 w-12 rounded-full bg-[#FFE8E8]" />
                        <div aria-hidden="true" className="absolute right-[2%] top-[24%] h-2 w-2 rounded-full bg-[#977DF5]" />
                        <div aria-hidden="true" className="absolute right-[5%] top-[58%] h-4 w-4 rounded-full bg-[#FFE8E8]" />
                        <div aria-hidden="true" className="absolute bottom-[12%] left-[4%] h-2 w-2 rounded-full bg-[#977DF5]" />
                        <img
                            src={shoppingImage}
                            alt="A woman carrying colorful shopping bags"
                            className="relative z-10 h-full w-full object-contain"
                        />
                    </div>
                </div>
            </section>

            <section aria-labelledby="about-story-heading" className="bg-white px-6 py-14 md:py-8">
                <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-8 text-center md:flex-row md:items-center md:justify-between md:gap-12 md:text-left">
                    <div className="flex flex-col gap-4 md:max-w-[360px]">
                        <p className="text-xs text-[#E74040]">Problems trying</p>
                        <h2 id="about-story-heading" className="my-0! text-2xl! font-bold! leading-8! text-[#252B42]!">
                            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
                        </h2>
                    </div>
                    <p className="text-sm leading-6 text-[#737373] md:max-w-[570px]">
                        Problems trying to resolve the conflict between the two major realms of Classical physics:
                        Newtonian mechanics
                    </p>
                </div>
            </section>

            <section aria-label="Company statistics" className="bg-white px-6 py-12 md:py-10">
                <ul className="mx-auto flex w-full max-w-[1050px] flex-col items-center gap-16 md:grid md:grid-cols-4 md:gap-6">
                    {companyStats.map(({ value, label }) => (
                        <li key={label} className="flex flex-col items-center text-center">
                            <p className="text-[56px] leading-none font-bold text-[#252B42] md:text-[40px]">{value}</p>
                            <p className="mt-2 text-sm font-bold text-[#737373]">{label}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-label="Our story" className="bg-white px-6 py-16 md:py-14">
                <div className="mx-auto w-full max-w-[1050px]">
                    <div className="relative mx-auto aspect-[1.22] w-full max-w-[528px] overflow-hidden rounded-2xl md:aspect-[1.83] md:max-w-[528px]">
                        <img
                            src={videoOverlayImage}
                            alt="Video preview"
                            className="h-full w-full object-cover"
                        />
                        <div aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#23A6F0] text-white">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6">
                                <path d="M8 5.5v13l10-6.5z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </section>

            <section aria-labelledby="meet-team-heading" className="bg-white px-6 pt-8 pb-12 text-center md:pt-12 md:pb-16">
                <div className="mx-auto flex max-w-[600px] flex-col items-center gap-4 text-[#252B42]">
                    <h2 id="meet-team-heading" className="my-0! max-w-[320px] text-[40px]! font-bold! leading-[1.2]! text-[#252B42]! md:max-w-none md:text-2xl!">
                        Meet Our Team
                    </h2>
                    <p className="max-w-[320px] text-sm leading-5 text-[#737373]">
                        Problems trying to resolve the conflict between the two major realms of Classical physics:
                        Newtonian mechanics
                    </p>
                    <div>
                        <ul>
                            {team.slice(0, 3).map((member) => (
                                <li key={member.id}>
                                    <TeamCard member={member} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    )
}
