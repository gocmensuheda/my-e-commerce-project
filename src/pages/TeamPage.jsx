import { Link } from 'react-router-dom'
import teamImage from '../assets/images/team.png'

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
        </>
    )
}
