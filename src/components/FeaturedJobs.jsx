import JobCard from './JobCard'

const jobs = [
  {
    id: 1,
    role: "Java Developer",
    company: "Example Technologies",
    location: "Hyderabad",
    experience: "1-3 years",
    salary: "Not disclosed",
    type: "Full-time",
    applicationUrl: "#"
  },
  {
    id: 2,
    role: "React Developer",
    company: "Sample Digital",
    location: "Bengaluru",
    experience: "0-2 years",
    salary: "Not disclosed",
    type: "Full-time",
    applicationUrl: "#"
  },
  {
    id: 3,
    role: "Backend Developer",
    company: "Demo Software",
    location: "Remote",
    experience: "2-4 years",
    salary: "Not disclosed",
    type: "Remote",
    applicationUrl: "#"
  }
];

function FeaturedJobs() {
  return (
    <section id="jobs" className="bg-[#F7F8FA] px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold text-amber-600">
              CAREER OPPORTUNITIES
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#142D4E] md:text-4xl">
              Featured Jobs
            </h2>

            <p className="mt-3 text-gray-600">
              Explore opportunities worth looking into.
            </p>
          </div>

          <a
            href="#all-jobs"
            className="font-semibold text-[#142D4E] hover:text-amber-700"
          >
            View all jobs →
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedJobs;
