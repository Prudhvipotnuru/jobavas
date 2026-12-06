
function About() {
    return (
        <section id="about" className="bg-white px-6 py-20">
            <div className="mx-auto max-w-5xl text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
                    About Jobavas
                </p>

                <h2 className="mt-4 text-3xl font-bold text-[#142D4E] md:text-4xl">
                    Your job search deserves trust, not noise.
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">
                    Finding a job is already challenging. Fake openings, misleading
                    descriptions and irrelevant listings make it even harder.
                    Jobavas is built to make the search simpler by focusing on
                    genuine opportunities and practical career guidance.
                </p>

                <div className="mt-12 grid grid-cols-1 gap-8 text-left md:grid-cols-2">
                    <div className="rounded-xl bg-[#F7F8FA] p-8">
                        <h3 className="text-xl font-bold text-[#142D4E]">
                            Every job verified by Jobavas
                        </h3>
                        <p className="mt-3 leading-relaxed text-gray-600">
                            We believe in quality over quantity. Every job listing
                            published on Jobavas goes through our verification process.
                        </p>
                    </div>

                    <div className="rounded-xl bg-[#F7F8FA] p-8">
                        <h3 className="text-xl font-bold text-[#142D4E]">
                            More than just job listings
                        </h3>
                        <p className="mt-3 leading-relaxed text-gray-600">
                            From interview preparation to career advice, Jobavas aims
                            to help job seekers become better prepared for opportunities.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
