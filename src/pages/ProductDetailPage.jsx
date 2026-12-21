import { ChevronRight, Eye, Heart, ShoppingCart, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import products from '../data/products';
import ProductCard from '../components/ProductCard'
import ClientLogos from '../components/ClientLogos'

export default function ProductDetailPage() {
    const { id } = useParams();
    const product = products.find((item) => item.id === Number(id))
    if (!product) return <p>Ürün bulunamadı.</p>
    return (
        <>
            <section className="bg-[#FAFAFA] py-6">
                <nav
                    aria-label="Breadcrumb"
                    className="mx-auto flex w-full max-w-[1050px] items-center justify-center gap-3 px-6 text-sm md:justify-start"
                >
                    <Link to="/" className="font-bold text-[#252B42]">Home</Link>
                    <ChevronRight aria-hidden="true" size={16} className="text-[#BDBDBD]" />
                    <Link to="/shop" className="font-bold text-[#737373]">Shop</Link>
                </nav>
            </section>
            <section className="bg-[#FAFAFA] py-8 md:py-12">
                <div className='mx-auto flex w-full max-w-[1050px] flex-col gap-8 px-6 md:flex-row md:items-start md:gap-10'>
                    <div className='w-full min-w-0 md:flex-[1.1]'>
                        <div className="aspect-[4/3] w-full">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-contain"
                            />
                        </div>

                    </div>
                    <div className='w-full min-w-0 md:flex-1'>
                        <h1 className="mb-3! text-2xl! font-normal! tracking-normal! text-[#252B42]!">
                            {product.name}
                        </h1>
                        <div className="mb-4 flex items-center gap-2">
                            <div
                                aria-label={`Rated ${product.rating} out of 5`}
                                className="flex text-[#F3CD03]"
                            >
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        aria-hidden="true"
                                        size={18}
                                        fill={star <= product.rating ? 'currentColor' : 'none'}
                                    />
                                ))}
                            </div>
                            <span className="text-sm font-bold text-[#737373]">
                                {product.reviewCount} Reviews
                            </span>
                        </div>
                        <p className="mb-2 text-2xl font-bold text-[#252B42]">
                            ${product.price.toFixed(2)}
                        </p>
                        <p className="font-bold text-[#737373]">
                            Availability :{' '}
                            <span className="text-[#23A6F0]">
                                {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </p>
                        <p className="mt-6 max-w-lg text-sm leading-6 text-[#737373]">
                            {product.description}
                        </p>
                        <div className="my-6 h-px w-full max-w-lg bg-[#BDBDBD]" />
                        <ul aria-label="Available colors" className="flex items-center gap-2">
                            {product.colors.map((color) => (
                                <li key={color}>
                                    <span
                                        role="img"
                                        aria-label={`Color ${color}`}
                                        className="block h-8 w-8 rounded-full"
                                        style={{ backgroundColor: color }}
                                    />
                                </li>
                            ))}
                        </ul>

                        <div className='mt-6 flex items-center gap-2'>
                            <button className='bg-[#23A6F0] text-[#FFFFFF] p-2 rounded-[5px] m-2'>Select Options</button>
                            <div className='flex items-center gap-4'>
                                <button className='rounded-full h-10 w-10 border border-[#E8E8E8] bg-white  flex items-center justify-center'>
                                    <Heart className='h-5 w-5 text-[#252B42]' size={16}/>
                                </button>
                                <button className='flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E8] bg-white'>
                                    <ShoppingCart className='h-5 w-5 text-[#252B42]'/>
                                </button>
                                <button className='flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E8] bg-white'>
                                    <Eye className='h-5 w-5 text-[#252B42]'/>
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            <section className='bg-white pt-8'>
                <div className='mx-auto flex w-full max-w-[1050px] items-center justify-center gap-4 border-b border-[#E8E8E8] px-6 pb-4 md:gap-8'>
                    <button type='button' className='whitespace-nowrap text-sm font-bold text-[#737373] md:text-xs'>
                        Description
                    </button>
                    <button type='button' className='whitespace-nowrap text-sm font-bold text-[#737373] md:text-xs'>
                        Additional Information
                    </button>
                    <button type='button' className='whitespace-nowrap text-sm font-bold text-[#737373] md:text-xs'>
                        Reviews (<span className='text-[#23856D]'>{product.reviewCount}</span>)
                    </button>
                </div>
            </section>
            <section aria-label='Product description' className="bg-white py-8">
                <div className='mx-auto flex w-full max-w-[1050px] flex-col items-start gap-8 px-6 md:flex-row'>
                    <figure className='w-full md:w-[30%] md:shrink-0'>
                        <img className='h-auto w-full object-cover' src={product.image} alt={product.name} />
                    </figure>
                    <div className='w-full md:w-[30%]'>
                        <h2 className='text-2xl! font-bold! text-[#252B42]! md:text-base!'>the quick fox jumps over</h2>
                        <p>{product.description}</p>
                        <p>{product.description}</p>
                        <p>{product.description}</p>
                    </div>
                    <div className='w-full md:flex-1'>
                        <section>
                            <h2 className='text-2xl! font-bold! text-[#252B42]! md:text-base!'>the quick fox jumps over</h2>
                            <ul>
                                <li>the quick fox jumps over the lazy dog</li>
                                <li>the quick fox jumps over the lazy dog</li>
                                <li>the quick fox jumps over the lazy dog</li>
                                <li>the quick fox jumps over the lazy dog</li>
                            </ul>
                        </section>
                        <section>
                            <h2 className='text-2xl! font-bold! text-[#252B42]! md:text-base!'>the quick fox jumps over</h2>
                            <ul>
                                <li>the quick fox jumps over the lazy dog</li>
                                <li>the quick fox jumps over the lazy dog</li>
                                <li>the quick fox jumps over the lazy dog</li>
                            </ul>
                        </section>
                    </div>
                </div>
            </section>
            <section className='bg-[#FAFAFA] py-12 md:py-8'>
                <div className='mx-auto w-full max-w-[1050px] px-6'>
                    <h2 className='mb-6 border-b border-[#E8E8E8] pb-4 text-center text-2xl! font-bold! text-[#252B42]! md:text-left md:text-base!'>
                        BESTSELLER PRODUCTS
                    </h2>
                    <ul className='flex flex-wrap justify-between gap-y-8'>
                        {products.slice(0, 8).map((product) => (
                            <li key={product.id} className='w-full min-w-0 sm:w-[48%] md:w-[22%]'>
                                <Link to={`/product/${product.id}`} className='block w-full bg-white'>
                                    <ProductCard product={product} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <ClientLogos />
        </>
    )
}
