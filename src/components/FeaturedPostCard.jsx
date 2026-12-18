import { CalendarDays, ChevronRight, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FeaturedPostCard({ post }) {
    return (
        <article className="flex h-full flex-col overflow-hidden border border-[#F0F0F0] bg-white shadow-sm">
            <div className="relative">
                <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-[1.27] w-full object-cover md:aspect-[1.48]"
                />
                <span className="absolute left-5 top-5 rounded bg-[#E74040] px-3 py-1 text-xs font-bold text-white shadow-sm">
                    {post.badge}
                </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
                <ul className="mb-3 flex flex-wrap gap-4 text-xs">
                    {post.tags.map((tag) => (
                        <li key={tag} className="text-[#737373]">
                            {tag}
                        </li>
                    ))}
                </ul>
                <h3 className="mb-3 text-xl font-normal leading-7 text-[#252B42]">
                    {post.title}
                </h3>
                <p className="text-sm leading-6 text-[#737373]">
                    {post.description}
                </p>
                <ul className="mt-4 mb-5 mt-8 flex items-center justify-between gap-3 text-xs text-[#737373]">
                    <li className="flex items-center gap-1.5">
                        <CalendarDays aria-hidden="true" size={16} className="shrink-0 text-[#23A6F0]" />
                        {post.date}
                    </li>
                    <li className="flex items-center gap-1.5">
                        <MessageSquare aria-hidden="true" size={16} className="shrink-0 text-[#23856D]" />
                        {post.commentCount} comments
                    </li>
                </ul>
                <Link
                    to="/"
                    className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-[#737373]"
                >
                    Learn More
                    <ChevronRight aria-hidden="true" size={18} className="text-[#23A6F0]" />
                </Link>
            </div>
        </article>
    )
}