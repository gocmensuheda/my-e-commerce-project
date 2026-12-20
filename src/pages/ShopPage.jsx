import { LayoutGrid, List } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FaAws, FaLeaf, FaLyft, FaRedditAlien, FaStripe } from 'react-icons/fa'
import categoryPlaceholder from '../assets/images/placeholder.png'
import ProductCard from '../components/ProductCard'
import ShopCard from '../components/ShopCard'
import products from '../data/products'


export default function ShopPage() {
    const categories = [
  { id: 1, title: 'CLOTHS', itemCount: 5, image: categoryPlaceholder },
  { id: 2, title: 'CLOTHS', itemCount: 5, image: categoryPlaceholder },
  { id: 3, title: 'CLOTHS', itemCount: 5, image: categoryPlaceholder },
  { id: 4, title: 'CLOTHS', itemCount: 5, image: categoryPlaceholder },
  { id: 5, title: 'CLOTHS', itemCount: 5, image: categoryPlaceholder },
]
    return (
        <>
        <section className="bg-[#FAFAFA] py-6">
            <div className="mx-auto flex w-full max-w-[1050px] flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
                <h1 className="m-0! text-2xl! font-bold! text-[#252B42]!">Shop</h1>
                <div>
                    <Link to="/" className="font-bold text-[#252B42]">Home</Link>
                    <span> &gt; </span>
                    <span>Shop</span>
                </div>
            </div>
        </section>
        <section className='bg-white py-8'>
            <div className='mx-auto w-full max-w-[1050px] px-6'>
                <ul className='flex flex-col gap-4 md:flex-row'>
                    {categories.map((category) => (
                        <li key={category.id}>
                            <ShopCard category={category} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
        <section className="bg-white py-6">
            <div className="mx-auto flex w-full max-w-[1050px] flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
                <p className="font-bold text-[#737373]">
                    Showing all {products.length} results
                </p>

                <div className="flex items-center gap-4">
                    <span className="font-bold text-[#252B42]">Views:</span>
                    <button
                        type="button"
                        aria-label="Grid view"
                        aria-pressed="true"
                        className="flex h-12 w-12 items-center justify-center rounded border border-[#E8E8E8] text-[#252B42]"
                    >
                        <LayoutGrid aria-hidden="true" size={18} />
                    </button>
                    <button
                        type="button"
                        aria-label="List view"
                        aria-pressed="false"
                        className="flex h-12 w-12 items-center justify-center rounded border border-[#E8E8E8] text-[#737373]"
                    >
                        <List aria-hidden="true" size={18} />
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    <label className="sr-only" htmlFor="shop-sort">Sort products</label>
                    <select
                        id="shop-sort"
                        defaultValue="popularity"
                        className="h-12 rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 text-sm text-[#737373]"
                    >
                        <option value="popularity">Popularity</option>
                        <option value="price-low-high">Price: Low to High</option>
                        <option value="price-high-low">Price: High to Low</option>
                    </select>
                    <button
                        type="button"
                        className="h-12 rounded bg-[#23A6F0] px-8 text-sm font-bold text-white"
                    >
                        Filter
                    </button>
                </div>
            </div>
        </section>
        <section className="bg-white pb-12">
            <div className="mx-auto w-full max-w-[1050px] px-6">
                <ul aria-label="Products" className="flex flex-wrap gap-y-12 md:-mx-4">
                    {products.map((product) => (
                        <li key={product.id} className="w-full md:w-1/4 md:px-4">
                            <ProductCard product={product} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
        <nav aria-label="Pagination" className="bg-white px-4 py-8">
            <div className="mx-auto flex justify-center">
                <div className="inline-flex overflow-hidden rounded-md border border-[#BDBDBD] shadow-sm">
                    <button
                        type="button"
                        disabled
                        className="h-14 border-r border-[#E8E8E8] bg-[#F3F3F3] px-6 text-sm font-bold text-[#BDBDBD]"
                    >
                        First
                    </button>
                    <button
                        type="button"
                        className="h-14 border-r border-[#E8E8E8] px-5 text-sm font-bold text-[#23A6F0]"
                    >
                        1
                    </button>
                    <button
                        type="button"
                        aria-current="page"
                        className="h-14 border-r border-[#E8E8E8] bg-[#23A6F0] px-5 text-sm font-bold text-white"
                    >
                        2
                    </button>
                    <button
                        type="button"
                        className="h-14 border-r border-[#E8E8E8] px-5 text-sm font-bold text-[#23A6F0]"
                    >
                        3
                    </button>
                    <button
                        type="button"
                        className="h-14 px-6 text-sm font-bold text-[#23A6F0]"
                    >
                        Next
                    </button>
                </div>
            </div>
        </nav>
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
        </>
    )
}