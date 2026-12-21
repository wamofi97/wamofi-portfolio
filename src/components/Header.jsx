import { useState } from "react";
// import { Link, scrollSpy } from "react-scroll";
import { Github, Linkedin, Mail } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export function Header({ activeSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-20 border-b border-neutral-400/80 shadow-md backdrop-blur-sm dark:border-neutral-700/80 dark:bg-transparent md:border-none md:bg-transparent md:shadow-none md:backdrop-blur-none`}
    >
      <nav className="mx-auto max-w-5xl px-4 py-4">
        <div className="flex items-center justify-between md:justify-center">
          <button
            onClick={() => scrollToSection("hero")}
            className="gradient-text cursor-pointer font-logo text-xl font-bold md:hidden"
          >
            wamofi.dev
          </button>
          <ThemeToggle />
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="z-10 hover:text-neutral-400 md:hidden"
          >
            <div className="flex flex-col gap-[4px]">
              <div
                className={`h-[3px] w-6 rounded-full bg-neutral-800 transition-transform duration-500 dark:bg-neutral-300 ${isMenuOpen ? "translate-y-[7px] rotate-45" : ""}`}
              ></div>
              <div
                className={`h-[3px] rounded-full bg-neutral-800 transition-[width] duration-500 dark:bg-neutral-300 ${isMenuOpen ? "w-0" : "w-6"}`}
              ></div>
              <div
                className={`h-[3px] w-6 rounded-full bg-neutral-800 transition-transform duration-500 dark:bg-neutral-300 ${isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              ></div>
            </div>
          </button>

          {/* Desktop menu */}
          <div className="hidden items-center gap-16 rounded-2xl border border-neutral-400/80 px-4 py-3 backdrop-blur-sm transition-colors dark:border-neutral-700/80 md:flex">
            <button
              onClick={() => scrollToSection("hero")}
              className="gradient-text group cursor-pointer font-logo text-xl font-bold"
            >
              wamofi.dev
            </button>

            <div className="text-md flex items-center gap-8 font-medium *:uppercase">
              <button
                onClick={() => scrollToSection("skills")}
                className={`${activeSection === "skills" ? "gradient-text hover:gradient text after:h-0" : "hover:text-teal-600 dark:hover:text-teal-400"} relative cursor-pointer transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all after:duration-300 hover:after:w-full dark:after:bg-teal-400`}
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={`${activeSection === "projects" ? "gradient-text hover:gradient text after:h-0" : "hover:text-teal-600 dark:hover:text-teal-400"} relative cursor-pointer transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all after:duration-300 hover:after:w-full dark:after:bg-teal-400`}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("experiences")}
                className={`${activeSection === "experiences" ? "gradient-text hover:gradient text after:h-0" : "hover:text-teal-600 dark:hover:text-teal-400"} relative cursor-pointer transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all after:duration-300 hover:after:w-full dark:after:bg-teal-400`}
              >
                Experiences
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`${activeSection === "about" ? "gradient-text hover:gradient text after:h-0" : "hover:text-teal-600 dark:hover:text-teal-400"} relative cursor-pointer transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all after:duration-300 hover:after:w-full dark:after:bg-teal-400`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={`${activeSection === "contact" ? "gradient-text hover:gradient text after:h-0" : "hover:text-teal-600 dark:hover:text-teal-400"} relative cursor-pointer transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all after:duration-300 hover:after:w-full dark:after:bg-teal-400`}
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}

        <div
          className={`absolute right-0 top-0 w-2/3 bg-neutral-200/95 transition-all duration-500 ease-in-out dark:bg-neutral-950/95 sm:w-1/2 md:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex min-h-screen flex-col items-center justify-evenly">
            <div className="flex flex-col gap-12 text-2xl font-medium uppercase">
              <button
                onClick={() => scrollToSection("skills")}
                className={`${activeSection === "skills" ? "gradient-text" : ""} hover:gradient-text cursor-pointer transition-colors duration-500`}
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={`${activeSection === "projects" ? "gradient-text" : ""} hover:gradient-text cursor-pointer transition-colors duration-500`}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("experiences")}
                className={`${activeSection === "experiences" ? "gradient-text" : ""} hover:gradient-text cursor-pointer transition-colors duration-500`}
              >
                Experiences
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`${activeSection === "about" ? "gradient-text" : ""} hover:gradient-text cursor-pointer transition-colors duration-500`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={`${activeSection === "contact" ? "gradient-text" : ""} hover:gradient-text cursor-pointer transition-colors duration-500`}
              >
                Contact
              </button>
            </div>
            {/* <ThemeToggle/> */}
            <div className="flex items-center justify-center gap-8">
              <a
                href="https://github.com/wamofi97"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors"
              >
                <Github className="h-8 w-8" />
              </a>
              <a
                href="https://linkedin.com/in/wanfirdausfauzi"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors"
              >
                <Linkedin className="h-8 w-8" />
              </a>
              <a
                href="mailto:wamofi.dev@gmail.com"
                aria-label="Email"
                className="transition-colors"
              >
                <Mail className="h-8 w-8" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
