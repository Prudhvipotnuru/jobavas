function JobCard({ job }) {
    return (
        <article className="rounded-xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="text-lg font-bold text-[#142D4E]">
                        {job.role}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {job.company}
                    </p>
                </div>

                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    {job.type}
                </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-sm text-gray-600">
                <span>📍 {job.location}</span>
                <span>💼 {job.experience}</span>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-sm font-semibold text-[#142D4E]">
                    {job.salary}
                </span>

                <a
                    href={job.applicationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-amber-700 transition hover:text-amber-900"
                >
                    View Details →
                </a>
            </div>
        </article>
    );
}

export default JobCard;
