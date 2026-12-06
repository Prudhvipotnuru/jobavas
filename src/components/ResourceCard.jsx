
function ResourceCard({ resource }) {
    return (
        <article className="group border-b border-gray-200 py-6">

            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-amber-700">
                <span>{resource.category}</span>
                <span className="h-1 w-1 rounded-full bg-gray-400"></span>
                <span>{resource.readTime} min read</span>
            </div>

            <h3 className="mt-3 text-xl font-bold leading-snug text-[#142D4E] transition group-hover:text-amber-700">
                {resource.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-600">
                {resource.description}
            </p>

            <a
                href={resource.url}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#142D4E] transition group-hover:gap-3"
            >
                Read article <span>→</span>
            </a>

        </article>
    );
}

export default ResourceCard;
