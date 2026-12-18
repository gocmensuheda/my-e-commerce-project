import { Link } from 'react-router-dom'
import categoryPlaceholder from '../assets/images/placeholder.png'
import ShopCard from '../components/ShopCard'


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
        </>
    )
}