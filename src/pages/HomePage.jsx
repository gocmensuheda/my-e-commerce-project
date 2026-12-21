import { Link } from 'react-router-dom'
import filterImage from '../assets/images/filter.png'
import shopHeroImage from '../assets/images/shop-hero-1-product-slide-1.jpg'
import shopHeroTwoImage from '../assets/images/shop-hero-2-png-picture-1.png'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import asianWomenAndMan from '../assets/images/asian-woman-man-with-winter-clothes 1.png'
import featuredPosts from '../data/featuredPosts'
import FeaturedPostCard from '../components/FeaturedPostCard'

export default function HomePage() {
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
                        {products.slice(0, 8).map((product) => (
                            <li key={product.id} className='w-full sm:w-[48%] lg:w-[22%]'>
                                <Link to={`/product/${product.id}`} className="block w-full">
                                    <ProductCard product={product} />
                                </Link>
                            </li>
                        ))}

                    </ul>
                </div>
            </section>
            <section className="bg-[#23856D] text-white">
                <div className="mx-auto flex min-h-[600px] max-w-[1050px] flex-col items-center justify-center gap-8 px-10 py-12 text-center md:flex-row md:justify-between md:text-left">
                    <div className="flex flex-col items-center md:items-start">
                        <p className="font-bold">SUMMER 2020</p>
                        <h2 className="my-6! text-4xl! font-bold! leading-tight! text-white!">
                            Vita Classic Product
                        </h2>
                        <p className="max-w-sm">
                            We know how large objects will act. We know how are objects will act. We know.
                        </p>
                        <div className="mt-6 flex flex-col items-center gap-6 md:flex-row">
                            <p className="text-2xl font-bold">$16.48</p>
                            <button
                                type="button"
                                className="rounded bg-[#2DC071] px-8 py-4 font-bold text-white"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    </div>
                    <div className="flex w-full justify-center md:w-1/2 md:justify-end">
                        <img
                            src={shopHeroTwoImage}
                            alt="Model wearing a white shirt"
                            className="block max-h-[480px] w-full object-contain object-bottom md:max-h-[560px]"
                        />
                    </div>
                </div>
            </section>
            <section className='bg-white py-12'>
                <div className="mx-auto flex w-full max-w-[1050px] flex-col-reverse px-4 md:flex-row md:items-center md:gap-8 md:px-6 xl:px-0">
                    <div className="w-full md:w-1/2">
                        <img
                        src={asianWomenAndMan}
                        alt="Couple wearing winter clothes"
                        className="block w-full"
                        />
                    </div>
                    <div className="mx-auto flex w-full max-w-[320px] flex-col items-center text-center md:mx-0 md:w-1/2 md:max-w-none md:items-start md:text-left">
                        <p className="text-sm font-bold tracking-wide text-[#BDBDBD]">SUMMER 2020</p>
                        <h2 className="my-4! max-w-[300px] text-4xl! font-bold! leading-tight! text-[#252B42]! md:max-w-sm md:text-3xl!">
                            Part of the Neural Universe
                        </h2>
                        <p className="mt-2! max-w-[300px] text-lg leading-7 text-[#737373] md:max-w-md md:text-base md:leading-6">
                            We know how large objects will act, but things on a small scale.
                        </p>
                        <div className="mt-8 flex w-full flex-col items-center gap-6 md:w-auto md:flex-row md:items-start md:gap-2">
                            <Link
                                to="/"
                                className="inline-flex h-[52px] w-[150px] items-center justify-center rounded bg-[#2DC071] px-6 text-sm font-bold text-white"
                            >
                                BUY NOW
                            </Link>
                            <Link
                                to="/"
                                className="inline-flex h-[52px] w-[162px] items-center justify-center rounded border border-[#2DC071] bg-white px-6 text-sm font-bold text-[#2DC071]"
                            >
                                READ MORE
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-white pt-8 pb-16 md:pt-12 md:pb-24">
                <div className="mx-auto w-full max-w-[1050px] px-6">
                    <header className="mb-10 flex flex-col items-center text-center md:mb-14">
                        <p className="mb-2 text-sm font-bold text-[#23A6F0]">Practice Advice</p>
                        <h2 className="mb-2 text-[40px]! font-bold! leading-[1.2]! text-black! md:text-2xl! md:leading-normal!">
                            Featured Posts
                        </h2>
                        <p className="max-w-xl text-base leading-6 text-[#737373] md:text-sm md:leading-5">
                            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics.
                        </p>
                    </header>
                    <ul className="flex flex-col gap-8 md:flex-row md:items-stretch">
                        {featuredPosts.map((post) => (
                            <li key={post.id} className="w-full min-w-0 md:flex-1">
                                <FeaturedPostCard post={post} />
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    )
}