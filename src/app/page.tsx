
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#222222]">

     
{/* Navigation */}
<nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-12">

  {/* Logo */}
  <a href="#" className="text-xl font-bold tracking-tight">
    Abhiram<span className="text-[#A47C55]">.</span>
  </a>

  {/* Desktop Navigation */}
  <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
    <a href="#about" className="transition hover:text-[#A47C55]">About</a>
    <a href="#skills" className="transition hover:text-[#A47C55]">Skills</a>
    <a href="#experience" className="transition hover:text-[#A47C55]">Experience</a>
    <a href="#projects" className="transition hover:text-[#A47C55]">Projects</a>
    <a href="#education" className="transition hover:text-[#A47C55]">Education</a>
    <a href="#contact" className="transition hover:text-[#A47C55]">Contact</a>
  </div>

  {/* Desktop Let's Talk Button */}
  <a
    href="#contact"
    className="hidden rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium transition hover:bg-black hover:text-white md:inline-block"
  >
    Let's Talk
  </a>

  {/* Mobile Navigation */}
  <details className="relative md:hidden">
    <summary className="cursor-pointer list-none rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium transition hover:bg-black hover:text-white">
      Menu
    </summary>

    <div className="absolute right-0 top-14 z-50 flex w-52 flex-col gap-4 rounded-xl border border-gray-200 bg-[#FAF9F6] p-5 text-sm font-medium text-gray-600 shadow-lg">
      <a href="#about" className="transition hover:text-[#A47C55]">About</a>
      <a href="#skills" className="transition hover:text-[#A47C55]">Skills</a>
      <a href="#experience" className="transition hover:text-[#A47C55]">Experience</a>
      <a href="#projects" className="transition hover:text-[#A47C55]">Projects</a>
      <a href="#education" className="transition hover:text-[#A47C55]">Education</a>
      <a href="#contact" className="transition hover:text-[#A47C55]">Contact</a>

      <hr className="border-gray-200" />

      <a href="#contact" className="font-semibold text-[#A47C55]">
        Let's Talk →
      </a>
    </div>
  </details>

</nav>


{/* Hero Section */}
<section className="mx-auto grid min-h-[auto] max-w-7xl items-center gap-12 px-6 py-12 md:min-h-[80vh] md:grid-cols-2 md:px-12 md:py-16">

  {/* Introduction */}
  <div className="animate-fade-in text-center md:text-left">
    <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#A47C55]">
      Hello, I'm
    </p>

    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
      Abhiram
      <br />
      Gollapalli<span className="text-[#A47C55]">.</span>
    </h1>

    <h2 className="mt-6 text-xl font-medium text-gray-600 sm:text-2xl">
      Software Developer
    </h2>

    <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-gray-500 md:mx-0">
      I enjoy building practical software solutions using Python,
      backend technologies, databases and Generative AI.
      I'm passionate about learning, solving problems and
      creating meaningful digital experiences.
    </p>

    {/* Buttons */}

{/* Buttons */}
<div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">

  <a
    href="#projects"
    className="rounded-full bg-[#222222] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#A47C55]"
  >
    Explore My Work →
  </a>

  <a
    href="#contact"
    className="rounded-full border border-gray-300 px-7 py-3.5 text-sm font-medium transition hover:border-black"
  >
    Contact Me
  </a>

  <a
    href="/resume.pdf"
    download="Abhiram_Gollapalli_Resume.pdf"
    className="rounded-full border border-[#A47C55] px-7 py-3.5 text-sm font-medium text-[#A47C55] transition hover:bg-[#A47C55] hover:text-white"
  >
    Download Resume ↓
  </a>

</div>

<p className="mt-10 text-sm text-gray-400">
  Python · SQL · Backend Development · Generative AI
</p>

  </div>

  {/* Profile Photo */}
  <div className="animate-fade-in delay-200 flex justify-center md:justify-end">
    <div className="relative h-[320px] w-[260px] overflow-hidden rounded-[45%_45%_12px_12px] bg-[#E9E4DC] shadow-xl sm:h-[400px] sm:w-[330px] md:h-[440px] md:w-[360px]">
      <Image
        src="/profile.jpg"
        alt="Abhiram Gollapalli"
        fill
        priority
        sizes="(max-width: 640px) 260px, (max-width: 768px) 330px, 360px"
        className="object-cover"
      />
    </div>
  </div>

</section>

{/* About Section */}
<section
  id="about"
  className="border-t border-gray-200 bg-white px-6 py-16 sm:py-20 md:px-12 md:py-24"
>
  <div className="mx-auto max-w-7xl">

    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A47C55]">
      Get to know me
    </p>

    <h2 className="animate-fade-in text-3xl font-bold tracking-tight sm:text-5xl">
  About Me
</h2>

    <div className="animate-fade-in grid gap-10 md:mt-10 md:grid-cols-2 md:gap-12">

      {/* About Introduction */}
      <div>
        <h3 className="text-xl font-semibold leading-relaxed sm:text-2xl">
          Building practical solutions through code,
          curiosity and continuous learning.
        </h3>

        <p className="mt-5 text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base sm:leading-8">
          I'm a Software Developer with a background in
          Computer Science and Engineering. I enjoy working
          with Python, SQL, backend development and
          Generative AI.
        </p>

        <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
          My experience includes developing RAG-based
          knowledge retrieval workflows, working with
          enterprise data and building machine learning
          projects. I enjoy solving problems and continuously
          improving my technical skills.
        </p>
      </div>

      {/* About Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

        <div className="rounded-2xl border border-gray-200 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
          <p className="text-3xl font-bold text-[#A47C55] sm:text-4xl">
            01
          </p>
          <h4 className="mt-4 font-semibold">Python Development</h4>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Programming, data processing and application logic.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
          <p className="text-3xl font-bold text-[#A47C55] sm:text-4xl">
            02
          </p>
          <h4 className="mt-4 font-semibold">Generative AI</h4>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            RAG pipelines, embeddings and prompt engineering.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:col-span-2 sm:p-7">
          <p className="text-3xl font-bold text-[#A47C55] sm:text-4xl">
            03
          </p>
          <h4 className="mt-4 font-semibold">Computer Science</h4>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Object-oriented programming, DSA, DBMS,
            Operating Systems and Computer Networks.
          </p>
        </div>

      </div>
    </div>
  </div>
</section>

{/* Skills Section */}
<section
  id="skills"
  className="border-t border-gray-200 bg-[#FAF9F6] px-6 py-16 sm:py-20 md:px-12 md:py-24"
>
  <div className="mx-auto max-w-7xl">

    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A47C55]">
      What I work with
    </p>

 <h2 className="animate-fade-in mt-4 text-3xl font-bold tracking-tight sm:text-5xl"> </h2>

    <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
      Technologies and concepts I use to build applications,
      work with data and explore intelligent software solutions.
    </p>

    {/* Skills Grid */}
<div className="animate-fade-in delay-200 mt-9 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">

      {/* Programming */}
      <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EDE5] text-2xl">
          💻
        </div>
        <h3 className="mt-5 text-lg font-semibold sm:mt-6 sm:text-xl">
          Programming
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-500">
          Python, SQL
        </p>
      </div>

      {/* Generative AI */}
      <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EDE5] text-2xl">
          🤖
        </div>
        <h3 className="mt-5 text-lg font-semibold sm:mt-6 sm:text-xl">
          AI & Generative AI
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-500">
          RAG, Prompt Engineering, Embeddings, Semantic Search,
          Pandas, NumPy, Scikit-Learn, NLTK, TensorFlow
        </p>
      </div>

      {/* Core Computer Science */}
      <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EDE5] text-2xl">
          🧠
        </div>
        <h3 className="mt-5 text-lg font-semibold sm:mt-6 sm:text-xl">
          Core CS
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-500">
          OOP, Data Structures, Algorithms, DBMS,
          Operating Systems, Computer Networks
        </p>
      </div>

      {/* Software Engineering */}
      <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EDE5] text-2xl">
          ⚙️
        </div>
        <h3 className="mt-5 text-lg font-semibold sm:mt-6 sm:text-xl">
          Software Engineering
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-500">
          SDLC, Agile, Testing, Debugging,
          Code Optimization, Documentation
        </p>
      </div>

      {/* Tools */}
      <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EDE5] text-2xl">
          🛠️
        </div>
        <h3 className="mt-5 text-lg font-semibold sm:mt-6 sm:text-xl">
          Tools & Platforms
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-500">
          Git, GitHub, VS Code, Jupyter Notebook,
          AWS, Infosys Navi
        </p>
      </div>

    </div>
  </div>
</section>

{/* Experience Section */}
<section
  id="experience"
  className="border-t border-gray-200 bg-white px-6 py-16 sm:py-20 md:px-12 md:py-24"
>
  <div className="mx-auto max-w-7xl">

    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A47C55]">
      My professional journey
    </p>

<h2 className="animate-fade-in mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
  Experience<span className="text-[#A47C55]">.</span>
</h2>

    <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
      My practical experience in software development,
      enterprise data workflows and AI-driven solutions.
    </p>

<div className="animate-fade-in delay-200 mt-10 grid gap-8 md:mt-14 md:grid-cols-[220px_1fr] md:gap-10">
      {/* Timeline */}
      <div className="md:pt-1">
        <p className="text-sm font-semibold text-[#A47C55]">
          JUL 2025 — JUL 2026
        </p>
        <p className="mt-2 text-sm text-gray-400">
          Chennai, India
        </p>
      </div>

      {/* Experience Details */}
      <div className="border-l-2 border-[#E9E1D7] pl-6 sm:pl-8">

        <div className="relative">

          <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-[#A47C55] bg-white sm:-left-[39px]"></span>

          <h3 className="text-xl font-bold sm:text-2xl">
            Python & AI/ML Intern
          </h3>

          <h4 className="mt-2 text-base font-medium text-[#A47C55] sm:text-lg">
            Infosys
          </h4>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
            Worked on Python-based enterprise data workflows
            and Generative AI solutions, focusing on knowledge
            retrieval, document processing and automation.
          </p>

          {/* Responsibilities */}
          <div className="mt-7 space-y-7 sm:mt-8 sm:space-y-6">

            <div>
              <h5 className="text-sm font-semibold sm:text-base">
                RAG-Based Knowledge Retrieval
              </h5>
              <p className="mt-2 text-sm leading-7 text-gray-500">
                Contributed to retrieval-augmented generation
                workflows using document ingestion, embeddings
                and semantic search for enterprise knowledge bases.
              </p>
            </div>

            <div>
              <h5 className="text-sm font-semibold sm:text-base">
                Enterprise Data Processing
              </h5>
              <p className="mt-2 text-sm leading-7 text-gray-500">
                Developed Python-based ingestion workflows
                to process structured and unstructured
                enterprise data.
              </p>
            </div>

            <div>
              <h5 className="text-sm font-semibold sm:text-base">
                Prompt Engineering & Automation
              </h5>
              <p className="mt-2 text-sm leading-7 text-gray-500">
                Worked with prompt engineering workflows on
                Infosys Navi and explored AI-driven automation
                for knowledge retrieval and enterprise tasks.
              </p>
            </div>

          </div>

          {/* Technology Tags */}
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "Python",
              "Generative AI",
              "RAG",
              "Embeddings",
              "Semantic Search",
              "Prompt Engineering"
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-gray-200 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-[#A47C55] hover:text-[#A47C55] sm:px-4"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

{/* Projects Section */}
<section
  id="projects"
  className="border-t border-gray-200 bg-[#FAF9F6] px-6 py-16 sm:py-20 md:px-12 md:py-24"
>
  <div className="mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="animate-fade-in mb-10 sm:mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A47C55]">
        My Work
      </p>

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Featured Projects<span className="text-[#A47C55]">.</span>
      </h2>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
        A selection of projects where I applied programming,
        machine learning, and problem-solving skills to build
        practical solutions.
      </p>
    </div>

    {/* Project Cards */}
<div className="animate-fade-in delay-200 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">

      {/* Project 1 */}
      <article className="group rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#F3EDE5] px-4 py-2 text-xs font-semibold tracking-wider text-[#A47C55]">
            PROJECT 01
          </span>

          <span className="text-xs text-gray-400 sm:text-sm">
            Machine Learning
          </span>
        </div>

        {/* Project Image */}
        <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-[#F3EDE5] sm:h-52">
          <Image
            src="/projects/sentiment-analysis.png"
            alt="Sentiment Analysis Project"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-3 transition duration-500 group-hover:scale-105"
          />
        </div>

        <h3 className="mb-3 text-lg font-bold sm:text-xl">
          AI-Powered Real-Time Sentiment Analysis
        </h3>

        <p className="mb-5 text-sm leading-7 text-gray-600">
          Developed an NLP-based system for sentiment classification
          and potential fake review detection. Built a modular
          pipeline covering text preprocessing, feature extraction,
          classification, and prediction.
        </p>

        {/* Technologies */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["Python", "Pandas", "NumPy", "Scikit-Learn", "NLP", "Machine Learning"].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#F5F3EF] px-3 py-1.5 text-xs font-medium text-gray-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href="https://github.com/Gollapalli-Abhiram21/AI-Powered-Real-Time-Sentiment-Analysis"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#A47C55] transition hover:gap-3"
        >
          View on GitHub <span>↗</span>
        </a>
      </article>

      {/* Project 2 */}
      <article className="group rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#F3EDE5] px-4 py-2 text-xs font-semibold tracking-wider text-[#A47C55]">
            PROJECT 02
          </span>

          <span className="text-xs text-gray-400 sm:text-sm">
            Predictive Analytics
          </span>
        </div>

        {/* Project Image */}
        <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-[#F3EDE5] sm:h-52">
          <Image
            src="/projects/employee-exit.png"
            alt="Employee Exit Prediction Project"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-3 transition duration-500 group-hover:scale-105"
          />
        </div>

        <h3 className="mb-3 text-lg font-bold sm:text-xl">
          Employee Exit Prediction and Analysis System
        </h3>

        <p className="mb-5 text-sm leading-7 text-gray-600">
          Developed an employee attrition prediction system using
          15K+ HR records. Performed data preprocessing, exploratory
          data analysis, model training, evaluation, and feature
          importance analysis to identify factors influencing
          employee attrition.
        </p>

        {/* Technologies */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib", "Data Analysis"].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#F5F3EF] px-3 py-1.5 text-xs font-medium text-gray-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href="https://github.com/Gollapalli-Abhiram21/Employee-Exit-Prediction-and-Analysis-System"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#A47C55] transition hover:gap-3"
        >
          View on GitHub <span>↗</span>
        </a>
      </article>

    </div>
  </div>
</section>


{/* Education Section */}
<section
  id="education"
  className="border-t border-gray-200 bg-white px-6 py-16 sm:py-20 md:px-12 md:py-24"
>
  <div className="mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="animate-fade-in mb-10 sm:mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A47C55]">
        Academic Background
      </p>

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Education<span className="text-[#A47C55]">.</span>
      </h2>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
        My academic journey and educational foundation in
        Computer Science and Engineering.
      </p>
    </div>

    {/* Education Timeline */}
    <div className="animate-fade-in delay-200 relative space-y-5 border-l-2 border-[#E8DED2] pl-6 sm:space-y-6 sm:pl-8">

      {/* B.Tech */}
      <div className="relative rounded-2xl border border-gray-200 bg-[#FAF9F6] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">

        <span className="absolute -left-[35px] top-7 h-4 w-4 rounded-full border-4 border-white bg-[#A47C55] sm:-left-[43px]"></span>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-base font-bold leading-relaxed sm:text-lg">
              Bachelor of Technology – Computer Science and Engineering
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              JNTUH University College of Engineering,
              Rajanna Sircilla
            </p>
          </div>

          <span className="shrink-0 text-sm font-semibold text-[#A47C55]">
            2021 – 2025
          </span>
        </div>
      </div>

      {/* Intermediate */}
      <div className="relative rounded-2xl border border-gray-200 bg-[#FAF9F6] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">

        <span className="absolute -left-[35px] top-7 h-4 w-4 rounded-full border-4 border-white bg-[#A47C55] sm:-left-[43px]"></span>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              Intermediate – MPC
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Trinity Junior College, Karimnagar
            </p>
          </div>

          <span className="shrink-0 text-sm font-semibold text-[#A47C55]">
            2019 – 2021
          </span>
        </div>
      </div>

      {/* SSC */}
      <div className="relative rounded-2xl border border-gray-200 bg-[#FAF9F6] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">

        <span className="absolute -left-[35px] top-7 h-4 w-4 rounded-full border-4 border-white bg-[#A47C55] sm:-left-[43px]"></span>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              Secondary School Certificate (SSC)
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Vasant Valley High School, Karimnagar
            </p>
          </div>

          <span className="shrink-0 text-sm font-semibold text-[#A47C55]">
            2019
          </span>
        </div>
      </div>

    </div>
  </div>
</section>


{/* Contact Section */}
<section
  id="contact"
  className="border-t border-gray-200 bg-[#F3EDE5] px-6 py-16 sm:py-20 md:px-12 md:py-24"
>
  <div className="animate-fade-in mx-auto max-w-4xl text-center">

    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A47C55]">
      Get In Touch
    </p>

    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
      Let's Build Something
      <span className="block text-[#A47C55]">Together.</span>
    </h2>

    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
      I'm always interested in connecting with people, exploring
      new opportunities, and working on meaningful technology
      projects. Feel free to reach out!
    </p>

    {/* Email Button */}
    <div className="mt-8 sm:mt-9">
      <a
        href="mailto:abhiramgollapalli2104@gmail.com"
        className="inline-flex items-center justify-center gap-3 rounded-full bg-[#222222] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#A47C55] sm:px-8"
      >
        <span>✉</span>
        Say Hello
        <span>↗</span>
      </a>
    </div>

    {/* Phone Contact */}
    <div className="mt-6">
      <a
        href="tel:+919440300176"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-[#A47C55]"
      >
        <span>☎</span>
        +91 94403 00176
      </a>
    </div>

    {/* Social Links */}
    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:mt-12 sm:gap-8">

      <a
        href="https://www.linkedin.com/in/abhiram-gollapalli/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-gray-700 transition hover:text-[#A47C55]"
      >
        LinkedIn ↗
      </a>

      <a
        href="https://github.com/Gollapalli-Abhiram21"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-gray-700 transition hover:text-[#A47C55]"
      >
        GitHub ↗
      </a>

      <a
        href="mailto:abhiramgollapalli2104@gmail.com"
        className="text-sm font-semibold text-gray-700 transition hover:text-[#A47C55]"
      >
        Email ↗
      </a>

    </div>

  </div>
</section>

{/* Footer */}
<footer className="border-t border-gray-200 px-6 py-6 text-center text-sm text-gray-400">
  © 2026 Abhiram Gollapalli. Built with Next.js.
</footer>
    </main>
  );
}
