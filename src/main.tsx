import { useEffect, useState } from "react";
import { Blog, Rows } from "./Blog";
import { byLanguage } from "./posts";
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
  const [zh, setZh] = useState(() => localStorage.getItem("language") === "zh");
  const posts = byLanguage[zh ? "zh" : "en"];
  const projectsShown = zh
    ? [
        {
          name: "TrustBench AI",
          tag: "应用人工智能 · 开发中",
          summary: "怎样判断一次改动是否真的让 AI 应用变得更好？",
          detail:
            "我的第一个案例是 VideoTruth。我计划用同一组诈骗场景比较不同模型的回答，记录模型、输入与结果，找出具体哪些用例失败了。",
        },
        {
          name: "MyBlog",
          tag: "React · Spring Boot",
          summary: "一个按主题整理文章、用 Markdown 写作的全栈博客。",
          detail:
            "一个主题可以包含多篇文章。React 从网址读取主题编号，Spring Boot 根据编号查找文章，所以读者可以直接打开某个主题。",
        },
      ]
    : projects;
  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en";
    localStorage.setItem("language", zh ? "zh" : "en");
  }, [zh]);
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
          (zh ? "技术笔记" : "Engineering notes")
        : zh
          ? "软件工程与应用人工智能"
          : "Software & Applied AI") + " | Jessica Zhu";
  }, [route, zh]);
  useEffect(() => {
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
            <a href="#projects">{zh ? "项目" : "Projects"}</a>
            <a href="#blog">{zh ? "博客" : "Blog"}</a>
            <a href="#about">{zh ? "关于我" : "About"}</a>
            <button
              className="language"
              onClick={() => setZh(!zh)}
              lang={zh ? "en" : "zh"}
            >
              {zh ? "English" : "中文"}
            </button>
            <button
              onClick={toggle}
              aria-label={zh ? "深色模式" : "Dark mode"}
              aria-pressed={dark}
            >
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
            <Blog route={route} zh={zh} />
          ) : (
            <>
              <div className="grid md:grid-cols-2 items-center py-12 md:py-20">
                <div>
                  <small>SYDNEY, AUSTRALIA</small>
                  <h1>
                    {zh ? "你好，我是" : "Hi, I’m"} <em>Jessica.</em>
                  </h1>
                  <p className="max-w-md">
                    {zh
                      ? "我在悉尼大学学习计算机科学。我开发 Web 应用，也在探索如何测试 AI 系统在真实场景中的表现。"
                      : "I study computer science at the University of Sydney. I build web applications and explore how to test AI systems in real-world situations."}
                  </p>
                  <a className="cta" href="#projects">
                    {zh ? "查看项目" : "View projects"}
                  </a>
                </div>
                <Harbour />
              </div>
              <section id="projects">
                <h2>{zh ? "精选项目" : "Selected projects"}</h2>
                <div className="grid md:grid-cols-2 gap-5">
                  {projectsShown.map((p) => (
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
                <h2>{zh ? "技术笔记" : "Engineering notes"}</h2>
                <Rows zh={zh} items={posts.slice(0, 3)} />
                <a className="cta" href="#blog">
                  {zh ? "浏览全部笔记" : "Browse all notes"}
                </a>
              </section>
              <section id="about">
                <h2>{zh ? "关于我" : "About me"}</h2>
                <p className="max-w-2xl">
                  {zh
                    ? "学习计算机科学之前，我学过商科，也管理过咖啡店。和顾客打交道让我习惯先问：如果出了问题，会发生什么？从数据库约束到 AI 评估，这个问题一直影响着我设计软件的方式。"
                    : "Before studying computer science, I studied commerce and managed a café. Working with customers taught me to ask what happens when something goes wrong. That question now shapes how I think about software, from database constraints to AI evaluation."}
                </p>
              </section>
            </>
          )}
        </main>
        <footer className="flex justify-between py-8">
          Jessica Zhu<a href="#home">{zh ? "返回首页" : "Back to home"}</a>
        </footer>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
