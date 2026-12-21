import { FaAws, FaLeaf, FaLyft, FaRedditAlien, FaStripe } from 'react-icons/fa'

export default function ClientLogos() {
    return (
        <section className="bg-[#FAFAFA] py-16 md:py-12">
            <div className="mx-auto w-full max-w-[1050px] px-6">
                <ul aria-label="Our clients" className="flex flex-col items-center gap-12 text-[#737373] md:flex-row md:justify-between md:gap-6">
                    <li role="img" aria-label="Hooli" className="text-4xl font-bold tracking-tight">hooli</li>
                    <li role="img" aria-label="Lyft">
                        <FaLyft aria-hidden="true" className="h-12 w-auto" />
                    </li>
                    <li role="img" aria-label="Leaf">
                        <FaLeaf aria-hidden="true" className="h-12 w-auto" />
                    </li>
                    <li role="img" aria-label="Stripe">
                        <FaStripe aria-hidden="true" className="h-12 w-auto" />
                    </li>
                    <li role="img" aria-label="Amazon Web Services">
                        <FaAws aria-hidden="true" className="h-12 w-auto" />
                    </li>
                    <li role="img" aria-label="Reddit">
                        <FaRedditAlien aria-hidden="true" className="h-12 w-auto" />
                    </li>
                </ul>
            </div>
        </section>
    )
}
