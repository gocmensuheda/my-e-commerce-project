export default function ProductCard({ product }) {
    return (
        <article className="w-full">
            <div className="w-full">
                <img src={product.image} alt={product.name} className="block w-full" />
            </div>
            <div className="font-bold flex flex-col items-center gap-3">
                <h3 className="text-[#252B42]">{product.name}</h3>
                <p className="text-[#737373]">{product.department}</p>
                <p className="flex items-center gap-2">
                    <span className="text-[#BDBDBD]">${product.originalPrice.toFixed(2)}</span>
                    <span className="text-[#23856D]">${product.price.toFixed(2)}</span>
                </p>
                <div className="flex justify-center gap-2">
                    {product.colors.map((color) => (
                        <span
                            key={color}
                            className="h-4 w-4 rounded-full"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div>

        </article>

    )
}