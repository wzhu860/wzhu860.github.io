import { useEffect, useState } from "react";
import { Blog, Rows } from "./Blog";
import { posts } from "./posts";
import { createRoot } from "react-dom/client";
import Harbour from "./Harbour";
import "./style.css";

const projects = [
  {
    name: "TrustBench AI",
    tag: "Applied AI · In progress",
    summary:
      "How can I tell whether a change to an AI application actually makes it better?",
    detail:
      "My first case study is VideoTruth. The plan is to compare responses to the same set of scam scenarios and keep a record of the model, input and result. I want to see which examples fail, not just an average score.",
  },
  {
    name: "MyBlog",
    tag: "React · Spring Boot",
    summary:
      "A full-stack blog for organising articles by topic and writing in Markdown.",
    detail:
      "A topic can have many articles. In the React interface, the topic ID comes from the URL. Spring Boot uses that ID to look up the articles, so a reader can open a topic directly without visiting the home page first.",
  },
];

function App() {
  const [route, setRoute] = useState(location.hash);
  const blog = route === "#blog" || route.startsWith("#blog/");
  useEffect(() => {
    const change = () => setRoute(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title =
      (blog
        ? posts.find((p) => p.id === route.slice(6))?.title ||
          "Engineering notes"
        : "Software & Applied AI") + " | Jessica Zhu";
    if (route === "#projects" || route === "#about")
      document.getElementById(route.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  function toggle() {
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  }
  return (
    <div className={dark ? "night" : ""} id="home">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <header className="flex items-center justify-between py-6">
          <a href="#home" className="brand">
            Jessica Zhu<span>.</span>
          </a>
          <nav className="flex items-center gap-4 md:gap-9">
            <a href="#projects">Projects</a>
            <a href="#blog">Blog</a>
            <a href="#about">About</a>
            <button onClick={toggle} aria-label="Dark mode" aria-pressed={dark}>
              <svg
                viewBox="0 0 24 24"
                width="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                {dark ? (
                  <>
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
                  </>
                ) : (
                  <path d="M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z" />
                )}
              </svg>
            </button>
          </nav>
        </header>
        <main>
          {blog ? (
            <Blog route={route} />
          ) : (
            <>
              <div className="grid md:grid-cols-2 items-center py-12 md:py-20">
                <div>
                  <small>SYDNEY, AUSTRALIA</small>
                  <h1>
                    Hi, I’m <em>Jessica.</em>
                  </h1>
                  <p className="max-w-md">
                    I study computer science at the University of Sydney. I
                    build web applications and explore how to test AI systems in
                    real-world situations.
                  </p>
                  <a className="cta" href="#projects">
                    View projects
                  </a>
                </div>
                <Harbour />
              </div>
              <section id="projects">
                <h2>Selected projects</h2>
                <div className="grid md:grid-cols-2 gap-5">
                  {projects.map((p) => (
                    <details key={p.name}>
                      <summary>
                        <small>{p.tag}</small>
                        <h3>{p.name}</h3>
                        <p>{p.summary}</p>
                      </summary>
                      <p>{p.detail}</p>
                    </details>
                  ))}
                </div>
              </section>
              <section>
                <h2>Engineering notes</h2>
                <Rows items={posts.slice(0, 3)} />
                <a className="cta" href="#blog">
                  Browse all notes
                </a>
              </section>
              <section id="about">
                <h2>About me</h2>
                <p className="max-w-2xl">
                  Before studying computer science, I studied commerce and
                  managed a café. Working with customers taught me to ask what
                  happens when something goes wrong. That question now shapes
                  how I think about software, from database constraints to AI
                  evaluation.
                </p>
              </section>
            </>
          )}
        </main>
        <footer className="flex justify-between py-8">
          Jessica Zhu<a href="#home">Back to top</a>
        </footer>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
