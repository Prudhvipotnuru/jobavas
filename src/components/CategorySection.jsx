function CategorySection() {
    const categories = [
    { name: "Java Developer", count: "Java & Spring Boot" },
    { name: "Frontend Developer", count: "React & JavaScript" },
    { name: "Backend Developer", count: "APIs & Databases" },
    { name: "Full Stack Developer", count: "Frontend & Backend" },
    { name: "Data Analyst", count: "SQL & Analytics" },
    { name: "Software Testing", count: "QA & Automation" },
  ];
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <p className="font-semibold text-amber-600">
            FIND YOUR DIRECTION
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#142D4E] md:text-4xl">
            Explore Jobs by Category
          </h2>

          <p className="mt-4 text-gray-600">
            Discover opportunities that match your skills and interests.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group cursor-pointer rounded-xl border border-gray-200 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-xl">
                💼
              </div>

              <h3 className="text-lg font-bold text-[#142D4E]">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {category.count}
              </p>

              <p className="mt-5 text-sm font-semibold text-amber-600 transition group-hover:translate-x-1">
                Explore opportunities →
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CategorySection;
