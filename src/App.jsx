import About from "./components/About";
import CareerAdvice from "./components/CareerAdvice";
import CategorySection from "./components/CategorySection";
import FeaturedJobs from "./components/FeaturedJobs";
import Footer from "./components/Footer";
import InterviewPrep from "./components/InterviewPrep";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section
          id="home"
          className="flex min-h-[75vh] items-center justify-center bg-[#F7F8FA] px-6 py-6"
        >
          <div className="max-w-3xl text-center">
            <span className="inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
              Real opportunities. Practical guidance.
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[#142D4E] md:text-6xl">
              Your next opportunity starts here.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              Discover genuine job opportunities, learn from interview
              experiences, and prepare confidently for your next career move.
            </p>

            <div className="mt-8 flex flex-col justify-center items-center gap-4 sm:flex-row">
              <a
                href="#jobs"
                className="rounded-lg bg-[#142D4E] px-7 py-3 font-semibold text-white transition hover:bg-[#203F66] w-55"
              >
                Explore Opportunities
              </a>

              <a
                href="#preparation"
                className="rounded-lg border border-[#142D4E] px-7 py-3 font-semibold text-[#142D4E] transition hover:bg-[#142D4E] hover:text-white w-55"
              >
                Start Preparing
              </a>
            </div>
          </div>
        </section>
        <CategorySection />
        <FeaturedJobs/>
        <InterviewPrep/>
        <CareerAdvice/>
        <About/>
      </main>
      <Footer/>
    </>
  );
}

export default App;
