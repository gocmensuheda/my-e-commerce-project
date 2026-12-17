export default function ProductCard({ image }) {
    return (
        <article className="w-full">
            <div className="w-full">
                <img src={image} alt="Graphic Design product" className="block w-full" />
            </div>
            <div className="font-bold flex flex-col items-center gap-3">
                <h3 className="text-[#252B42]">Graphic Design</h3>
                <p className="text-[#737373]">English Department</p>
                <p className="flex items-center gap-2">
                    <span>$16.48</span>
                    <span className="text-[#23856D]">$6.48</span>
                </p>
                <div className="flex justify-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-sky-500" />
                    <span className="h-4 w-4 rounded-full bg-emerald-700" />
                    <span className="h-4 w-4 rounded-full bg-orange-500" />
                    <span className="h-4 w-4 rounded-full bg-slate-800" />
                </div>
            </div>

        </article>

    )
}