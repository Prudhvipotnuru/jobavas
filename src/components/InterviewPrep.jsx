import ResourceCard from "./ResourceCard";
import resources from '../jsonFiles/interviewResources.json'

function InterviewPrep() {
    return (
        <section id="preparation" className="bg-white px-6 py-20">

            <div className="mx-auto max-w-7xl">

                <div className="mb-12">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                        Learn. Practice. Improve.
                    </p>

                    <h2 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-[#142D4E] md:text-5xl">
                        Prepare smarter for your next interview.
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
                        Practical technical resources and interview preparation
                        material to help you build confidence.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-2">

                    <div>
                        <div className="mb-4 border-b-2 border-[#142D4E] pb-3">
                            <h3 className="text-lg font-bold text-[#142D4E]">
                                Latest Preparation Guides
                            </h3>
                        </div>

                        {resources.map((resource) => (
                            <ResourceCard
                                key={resource.id}
                                resource={resource}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl bg-[#142D4E] p-8 text-white md:p-10">

                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-[#F5B942]">
                                Featured Practice
                            </span>

                            <h3 className="mt-6 text-3xl font-bold leading-tight">
                                Don't just read interview questions. Solve them.
                            </h3>

                            <p className="mt-5 leading-7 text-gray-300">
                                Challenge yourself with practical SQL problems,
                                Java coding exercises and real-world scenarios.
                            </p>
                        </div>

                        <a
                            href="#"
                            className="mt-10 inline-flex w-fit items-center gap-3 rounded-lg
                         bg-[#F5B942] px-6 py-3 font-bold text-[#142D4E] transition
                          hover:bg-amber-300 group"
                        >
                            <p>Start Practicing </p>
                            <span className="group-hover:translate-x-1 transition-all">→</span>
                        </a>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default InterviewPrep;
