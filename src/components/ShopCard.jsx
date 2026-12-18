export default function ShopCard({ category }) {
    return (
        <article>
            <div className="relative w-full overflow-hidden">
                <img src={category.image} alt={category.title} className="block aspect-square w-full object-cover"/>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <h3>{category.title}</h3>
                    <p>{category.itemCount} items</p>
                </div>
            </div>
        </article>
    )
}
