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
        <section id="advice" className="bg-amber-50 p-5">
            <div className="flex justify-between py-5 px-3">
                <div className="rounded-xl bg-blue-900 p-10 min-w-xl">
                    <h1 className="text-5xl font-bold text-gray-200">Career Advices</h1>
                </div>
                <div className="flex flex-col gap-6 px-10 py-12 max-w-7xl mx-auto">
                    {adviceArticles.map((advice) => (
                        <div className="flex flex-col gap-3 border-b pb-5 border-gray-400 group" key={advice.id}>
                            <div className="flex gap-3 text-sm text-blue-950 uppercase">
                                <h1>{advice.category}</h1>
                                <p>•</p>
                                <p>{advice.readTime}</p>
                            </div>
                            <div className="flex flex-col justify-center items-start gap-3">
                                <h1 className="text-xl font-bold">{advice.title}</h1>
                                <p className="text-sm text-gray-500 font-light
                                leading-relaxed">{advice.description}</p>
                                <a href="#" className="text-orange-400 text-sm group-hover:space-x-2 flex 
                                gap-1"><p>Read advice</p> <span className="">→</span></a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CareerAdvice;
