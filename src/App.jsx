import { useState, useEffect } from "react";

const DATA = {
  name: "Likhitha Talluri",
  title: "Computer Science Graduate",
  tagline: "I turn complex problems into clean, human-centred products.",
  about:
    "I'm a developer who cares as much about the feel of an interface as the architecture behind its building web apps.",
  skills: [
    "Java", "Python", "C", "C++",
    "MYSQL","SQLite" , "Javascript", "HTML", "CSS",
    "React","Tailwind CSS","Git","GitHub",
  ],
  projects: [
    {
      title: "My Portfolio website",
      description:
        "A modern, responsive personal portfolio website showcasing my skills, projects, education, and contact information. Built with a clean user interface and optimized for performance to create a professional online presence.",
      tags: ["React", "Tailwind CSS", "Javascript"],
      link: "#",
      color: "from-violet-500 to-indigo-600",
    },
    {
      title: "Netflix Clone",
      description:
        "A responsive Netflix clone that recreates the look and feel of the original streaming platform. It features a modern UI, movie browsing, dynamic content display, and a seamless user experience across desktop and mobile devices.",
      tags: ["React", "Tailwind CSS", "Javascript","React Router","Git"],
      link: "#",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Expense Tracker",
      description:
        "A responsive expense tracker application that helps users manage their finances by recording income and expenses, categorizing transactions, and providing a clear overview of spending habits through an intuitive interface.",
      tags: ["React.js","Vite","HTML5","Tailwind CSS","JavaScript"],
      link: "#",
      color: "from-orange-500 to-rose-600",
    },
   
  ],
  social: {
    linkedin: "https://linkedin.com",
    email: "alex@example.com",
  },
};


function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Badge({ label }) {
  return (
    <span className="px-3 py-1 text-xs font-semibold tracking-wide rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
      {label}
    </span>
  );
}

function Navbar({ darkMode, setDarkMode }) {
  // Track whether user has scrolled so we can add a shadow
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll); // cleanup
  }, []);

  const navLinks = ["About", "Projects", "Contact"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? "bg-white/80 dark:bg-gray-950/80 backdrop-blur shadow-sm" : "bg-transparent"}`}
    >
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Brand */}
        <button
          onClick={() => scrollTo("hero")}
          className="text-lg font-bold tracking-tight text-gray-900 dark:text-white"
        >
          {DATA.name.split(" ")[0]}
          <span className="text-indigo-500">.</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5"
            aria-label="Open menu"
          >
            <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => { scrollTo(link.toLowerCase()); setMenuOpen(false); }}
              className="text-left text-sm font-medium text-gray-700 dark:text-gray-200"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 relative overflow-hidden"
    >
      {/* Decorative blurred gradient blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-300/30 dark:bg-indigo-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-violet-300/30 dark:bg-violet-700/20 rounded-full blur-3xl pointer-events-none" />

      {/* Status badge */}
      <span className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold tracking-wide border border-emerald-200 dark:border-emerald-800">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Available for work
      </span>

      {/* Main heading */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight max-w-3xl">
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
          {DATA.name}
        </span>
      </h1>

      {/* Sub-title */}
      <p className="mt-4 text-lg sm:text-xl font-medium text-indigo-600 dark:text-indigo-400">
        {DATA.title}
      </p>

      {/* Tagline */}
      <p className="mt-4 max-w-xl text-gray-500 dark:text-gray-400 text-base sm:text-lg leading-relaxed">
        {DATA.tagline}
      </p>

      {/* CTA buttons */}
      <div className="mt-10 flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => scrollTo("projects")}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40"
        >
          View my work
        </button>
        <button
          onClick={() => scrollTo("contact")}
          className="px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition"
        >
          Get in touch
        </button>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 text-xs">
        <span>scroll</span>
        <span className="animate-bounce">↓</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Avatar placeholder with initials */}
        <div className="flex justify-center">
          <div className="relative w-56 h-56 sm:w-72 sm:h-72">
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-3xl rotate-6 bg-gradient-to-br from-indigo-400 to-violet-500 opacity-20" />
            <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-6xl font-black text-white shadow-2xl shadow-indigo-200 dark:shadow-indigo-900/40">
              {/* Replace this with <img> once you have a real photo */}
              {DATA.name.split(" ").map(n => n[0]).join("")}
            </div>
          </div>
        </div>

        {/* Bio text + skills */}
        <div>
          {/* Section eyebrow label */}
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-3">
            About me
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-5">
            Developer by trade,<br />designer at heart
          </h2>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
            {DATA.about}
          </p>

          {/* Skills grid */}
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill) => (
              <Badge key={skill} label={skill} />
            ))}
          </div>

          {/* Resume download button */}
          <a
            href="#"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Download résumé →
          </a>
        </div>
      </div>
    </section>
  );
}


function ProjectCard({ project }) {
  return (
    <a
      href={project.link}
      className="group relative flex flex-col rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Coloured gradient header strip */}
      <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />

      <div className="p-6 flex flex-col flex-1 gap-3">
        {/* Project title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow link indicator */}
        <span className="mt-4 text-xs font-semibold text-indigo-500 group-hover:underline">
          View project →
        </span>
      </div>
    </a>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-3">
          Selected work
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-12">
          Things I've built
        </h2>

        {/* Responsive grid of project cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {DATA.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* Link to full work */}
        <div className="mt-12 text-center">
          <a
            href={DATA.social.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800 transition shadow-sm"
          >
            See all on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  // Local form state
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // 'idle' | 'sent'

  /** Update a field in the form state */
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  
  function handleSubmit(e) {
    e.preventDefault();
   
    console.log("Form submitted:", form);
    setStatus("sent");
    setForm({ name: "", email: "", message: "" }); // reset
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-3 text-center">
          Get in touch
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 text-center">
          Let's work together
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-12 text-sm">
          Whether you have a project in mind or just want to say hello — my inbox is always open.
        </p>

        {/* Success message shown after submission */}
        {status === "sent" ? (
          <div className="text-center py-16 px-6 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <p className="text-4xl mb-4">🎉</p>
            <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">Message sent!</h3>
            <p className="text-sm text-emerald-600 dark:text-emerald-500">
              Thanks for reaching out. I'll get back to you within 24 hours.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 text-sm underline text-emerald-700 dark:text-emerald-400"
            >
              Send another message
            </button>
          </div>
        ) : (
          /* Contact form */
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name + Email row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className={inputClass}
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className={inputClass}
              />
            </div>

            {/* Message textarea */}
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project…"
              required
              rows={6}
              className={inputClass + " resize-none"}
            />

            {/* Submit button */}
            <button
              type="submit"
              className="mt-2 w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40"
            >
              Send message
            </button>
          </form>
        )}

        {/* Social links */}
        <div className="mt-12 flex justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
          <a href={DATA.social.github} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            GitHub
          </a>
          <a href={DATA.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            LinkedIn
          </a>
          <a href={`mailto:${DATA.social.email}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Email
          </a>
        </div>
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-gray-100 dark:border-gray-800 text-center text-xs text-gray-400 dark:text-gray-600">
      Built with React & Tailwind CSS ·{" "}
      <span className="text-indigo-400">{DATA.name}</span> © {new Date().getFullYear()}
    </footer>
  );
}


export default function App() {
  
  const [darkMode, setDarkMode] = useState(() => {
    
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    
    <div className="font-sans text-gray-900 dark:text-white bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
