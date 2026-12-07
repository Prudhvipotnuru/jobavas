const adviceArticles = [
    {
        id: 1,
        category: "Job Search",
        title: "How to explain an employment gap in an interview",
        description:
            "Learn how to explain a career break honestly while keeping the focus on your skills and readiness.",
        readTime: "5 min read",
    },
    {
        id: 2,
        category: "Resume",
        title: "Build a resume that highlights your actual experience",
        description:
            "Understand how to present projects, technical skills and work experience clearly.",
        readTime: "6 min read",
    },
    {
        id: 3,
        category: "Career Growth",
        title: "How to prepare for your first technical interview",
        description:
            "A practical approach to preparing for coding, SQL and project-related questions.",
        readTime: "7 min read",
    },
];

function CareerAdvice() {
    return (

        <section id="advice" className="bg-amber-50 px-6 py-16">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-3">

                <div className="rounded-xl bg-[#142D4E] p-8 md:col-span-1">
                    <h2 className="text-4xl font-bold text-white">
                        Career Advice
                    </h2>
                    <p className="mt-5 leading-relaxed text-gray-200">
                        Practical guidance to help you navigate job searches,
                        interviews, resumes and career growth.
                    </p>
                </div>

                <div className="md:col-span-2">
                    {adviceArticles.map((advice) => (
                        <article
                            key={advice.id}
                            className="group flex flex-col gap-3 border-b border-gray-300 py-6"
                        >
                            <div className="flex gap-3 text-sm uppercase text-[#142D4E] tracking-widest">
                                <span>{advice.category}</span>
                                <span>•</span>
                                <span>{advice.readTime}</span>
                            </div>

                            <h3 className="text-xl font-bold text-[#25364A]">
                                {advice.title}
                            </h3>

                            <p className="leading-relaxed text-gray-600">
                                {advice.description}
                            </p>

                            <a
                                href="#"
                                className="flex items-center gap-1 text-sm font-semibold text-amber-700 transition-all group-hover:gap-2"
                            >
                                Read advice <span>→</span>
                            </a>
                        </article>
                    ))}
                </div>

            </div>
        </section>

    );
}

export default CareerAdvice;
