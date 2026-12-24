import { Link } from 'react-router-dom'
import shoppingImage from '../assets/images/about1.png'
import videoOverlayImage from '../assets/images/about2.png'
import ctaImage from '../assets/images/about3.png'
import ClientLogos from '../components/ClientLogos'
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
                </div>
                <ul aria-label="Featured team members" className="mx-auto mt-12 grid w-full max-w-[1050px] grid-cols-1 justify-items-center gap-y-12 md:grid-cols-3 md:gap-x-6">
                    {team.slice(0, 3).map((member) => (
                        <li key={member.id} className="w-full max-w-[320px] md:max-w-none">
                            <TeamCard member={member} />
                        </li>
                    ))}
                </ul>
            </section>
            <section aria-labelledby="companies-heading" className="bg-[#FAFAFA] px-6 pt-16 text-center">
                <div className="mx-auto flex max-w-[600px] flex-col items-center gap-4">
                    <h2 id="companies-heading" className="my-0! text-4xl! font-bold! leading-tight! text-[#252B42]! md:text-2xl!">
                        Big Companies Are Here
                    </h2>
                    <p className="max-w-[320px] text-sm leading-5 text-[#737373]">
                        Problems trying to resolve the conflict between the two major realms of Classical physics:
                        Newtonian mechanics
                    </p>
                </div>
            </section>
            <ClientLogos />
            <section aria-labelledby="work-with-us-heading" className="grid bg-[#2F7CC3] text-white md:min-h-[500px] md:grid-cols-[59%_41%]">
                <div className="flex flex-col items-center justify-center px-6 py-20 text-center md:items-start md:px-12 md:py-16 md:text-left lg:px-20">
                    <div className="w-full max-w-[440px]">
                        <p className="text-sm font-bold">WORK WITH US</p>
                        <h2 id="work-with-us-heading" className="my-6! text-[40px]! font-bold! leading-tight! text-white!">
                            Now Let’s grow Yours
                        </h2>
                        <p className="max-w-[440px] text-sm leading-5">
                            The gradual accumulation of information about atomic and small-scale behavior during the
                            first quarter of the 20th
                        </p>
                        <Link
                            to="/contact"
                            className="mt-6 inline-flex h-[52px] min-w-[130px] items-center justify-center rounded border border-white px-6 text-sm font-bold text-white"
                        >
                            Button
                        </Link>
                    </div>
                </div>
                <img
                    src={ctaImage}
                    alt="Woman wearing a pink sweater"
                    className="hidden h-full min-h-[500px] w-full object-cover object-top md:block"
                />
            </section>
        </>
    )
}
