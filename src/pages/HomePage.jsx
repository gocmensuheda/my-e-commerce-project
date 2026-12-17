import { Link } from 'react-router-dom'
import filterImage from '../assets/images/filter.png'
import shopHeroImage from '../assets/images/shop-hero-1-product-slide-1.jpg'
import productCoverImage from '../assets/images/product-cover-5.png'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
    const products = Array(8).fill(productCoverImage)
    return (
        <>
            <section className='relative'>
                <img
                    src={shopHeroImage}
                    alt="Woman carrying shopping bags in a summer outfit"
                    className="w-full"
                />
                <div className='absolute inset-0 flex flex-col items-center justify-center text-center text-white md:items-start md:pl-24 md:text-left'>
                    <p>SUMMER 2020</p>
                    <h1>NEW COLLECTION</h1>
                    <p>We know how large objects will act, but things on a small scale.</p>
                    <Link to="/" className="mt-5 inline-flex items-center justify-center rounded bg-[#2DC071] px-6 py-2 font-bold text-white">SHOP NOW</Link>
                </div>
            </section>
            <section className="bg-[#FFFFFF] py-12">
                <div className="mb-8 text-center text-[#737373]">
                    <h2 className="mb-2! text-[#252B42]!">EDITOR'S PICK</h2>
                    <p>Problems trying to resolve the conflict between</p>
                </div>
                <div className="mx-auto w-full max-w-[1050px] px-10 md:px-6 xl:px-0">
                    <ul className="flex flex-col gap-4 md:flex-row">
                        <li className="min-w-0 md:flex-[2]">
                            <Link to="/" className="relative block h-[500px] md:h-[520px]">
                                <img src={filterImage} alt="" className="h-full w-full object-cover" />
                                <span className="absolute bottom-4 left-4 bg-white px-8 py-4 font-bold text-[#252B42]">MEN</span>
                            </Link>
                        </li>
                        <li className="min-w-0 md:flex-1">
                            <Link to="/" className="relative block h-[500px] md:h-[520px]">
                                <img src={filterImage} alt="" className="h-full w-full object-cover" />
                                <span className="absolute bottom-4 left-4 bg-white px-8 py-4 font-bold text-[#252B42]">WOMEN</span>
                            </Link>
                        </li>
                        <li className="flex min-w-0 flex-col gap-4 md:flex-1">
                            <Link to="/" className="relative block h-[242px] md:h-[252px]">
                                <img src={filterImage} alt="" className="h-full w-full object-cover" />
                                <span className="absolute bottom-4 left-4 bg-white px-8 py-4 font-bold text-[#252B42]">ACCESSORIES</span>
                            </Link>
                            <Link to="/" className="relative block h-[242px] md:h-[252px]">
                                <img src={filterImage} alt="" className="h-full w-full object-cover" />
                                <span className="absolute bottom-4 left-4 bg-white px-8 py-4 font-bold text-[#252B42]">KIDS</span>
                            </Link>
                        </li>
                    </ul>

                </div>
            </section>
            <section className="bg-white py-12">
                <div className="mb-12 text-center text-[#737373] md:mb-20">
                    <p>Featured Products</p>
                    <h2 className="my-2! text-[#252B42]!">BESTSELLER PRODUCTS</h2>
                    <p>Problems trying to resolve the conflict between</p>
                </div>
                <div className="mx-auto w-full max-w-[1050px] px-10 md:px-6 xl:px-0">
                    <ul className='flex flex-wrap justify-between gap-y-8'>
                        {products.map((image, index) => (
                            <li key={index} className='w-full sm:w-[48%] lg:w-[22%]'>
                                <Link to="/" className="block w-full">
                                    <ProductCard image={image} />
                                </Link>
                            </li>
                        ))}

                    </ul>
                </div>
            </section>
            <section>

            </section>
            <section>

            </section>
            <section>

            </section>
        </>
    )
}