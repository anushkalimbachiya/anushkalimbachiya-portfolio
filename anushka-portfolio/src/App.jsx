import { useState } from "react";
import { LINKS, nav, terminal, strip, about, skills, work, github, experience, education } from "./data.js";

const I = ({ children, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const ArrowDR = () => <I size={16}><path d="M7 7l10 10M17 8v9H8" /></I>;
const Mail = () => <I size={20}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></I>;
const Send = () => <I size={20}><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" /></I>;
const Gh = ({ size = 22 }) => (
  <I size={size}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2" /></I>
);
const Li = () => <I size={22}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></I>;
const Spark = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1c.6 5.5 3.5 9.4 11 11-7.5 1.6-10.4 5.5-11 11-.6-5.5-3.5-9.4-11-11C8.5 10.4 11.4 6.5 12 1z" /></svg>;

const Head = ({ label, children }) => (
  <div className="sec-head"><span className="label">{label}</span><h2>{children}</h2></div>
);
const Card = ({ r, i }) => (
  <a className="repo" href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.name} on GitHub`}>
    <div className="repo-top"><span className="idx">/0{i + 1}</span><Gh /></div>
    <h3>{r.name}</h3><p>{r.desc}</p>
    <span className="chip">{r.tag}</span>
    <span className="vg">View on GitHub <ArrowDR /></span>
  </a>
);

export default function App() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    const body = `${f.message}\n\n— ${f.name} (${f.email})`;
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav container">
          <a href="#top" className="brand"><span className="logo">AL</span><b>anushka.dev</b></a>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
          <ul className={open ? "open" : ""}>
            {nav.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a></li>)}
          </ul>
        </nav>
      </header>

      <main className="container" id="top">
        <section className="hero">
          <div className="hero-l">
            <p className="eyebrow"><i className="dot" />Python · React · AI/ML</p>
            <h1>Anushka<br />Limbachiya<span>.</span></h1>
            <p className="roles">Software Developer &nbsp;|&nbsp; Python Developer &nbsp;|&nbsp; AI/ML Enthusiast</p>
            <p className="lead">I build practical digital solutions with Python, React and modern web technologies — and I am exploring where full-stack development meets machine learning.</p>
            <div className="btns">
              <a className="btn solid" href="#work">Explore Selected Work <ArrowDR /></a>
              <a className="btn ghost" href="#contact">Contact Me <Mail /></a>
            </div>
          </div>
          <div className="term">
            <div className="term-bar"><i className="r" /><i className="y" /><i className="g" /><span>anushka@dev: ~</span></div>
            {terminal.map((t) => (
              <div className="tblock" key={t.cmd}>
                <p className="cmd"><b>$</b> {t.cmd}</p>
                {t.out.map((o) => <p className="out" key={o}>→ {o}</p>)}
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="strip"><ul className="container">{strip.map((s) => <li key={s}>{s}</li>)}</ul></div>

      <main className="container">
        <section id="about">
          <Head label="01 — About">Building practical software, end to end.</Head>
          <div className="about">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </section>

        <section id="skills">
          <Head label="02 — Skills">The stack I build with.</Head>
          <div className="skills">
            {skills.map((s, i) => (
              <div className="skill" key={s.name}>
                <span className="idx">/0{i + 1}</span><h3>{s.name}</h3>
                <p>{s.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work">
          <Head label="03 — Work">{work.heading}</Head>
          <div className="repos three work-grid">
            {work.projects.map((p, i) => (
              <article className="work-card" key={p.name}>
                <div className="work-top">
                  <span className="idx">/0{i + 1}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="work-desc">{p.desc}</p>
                <div className="work-block">
                  <span className="work-sub">Tech Stack</span>
                  <ul className="work-chips" aria-label={`${p.name} technologies`}>
                    {p.tech.map((t) => <li className="chip" key={t}>{t}</li>)}
                  </ul>
                </div>
                <div className="work-block">
                  <span className="work-sub">Key Features</span>
                  <ul className="work-features">
                    {p.features.map((feat) => <li key={feat}>{feat}</li>)}
                  </ul>
                </div>
                <div className="work-actions">
                  <a className="btn btn-sm ghost" href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={`${p.name} GitHub repository`}>
                    <Gh size={16} /> GitHub
                  </a>
                  {p.liveUrl && (
                    <a className="btn btn-sm solid" href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`${p.name} live demo`}>
                      Live Demo <ArrowDR />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="github">
          <Head label="03.5 — GitHub">Latest from the source.</Head>
          <p className="lead sm">{github.intro}</p>
          <div className="repos">
            {github.repos.map((r, i) => <Card r={r} i={i} key={r.name} />)}
          </div>
        </section>

        <section id="experience">
          <Head label="04 — Experience">Where I have worked.</Head>
          <div className="two">
            {experience.map((e) => (
              <article className="exp" key={e.role}>
                <span className="mono-up">{e.type}</span><h3>{e.role}</h3>
                <p className="org">{e.org}</p><p className="muted">{e.desc}</p>
              </article>
            ))}
          </div>
          <h4 id="education" className="edu-label">Education</h4>
          <div className="two">
            {education.map((e) => (
              <article className="edu" key={e.degree}>
                <Spark />
                <div><h3>{e.degree}</h3><p className="org">{e.org}</p><p className="year">{e.year}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="last">
          <Head label="05 — Contact">Let's make something useful.</Head>
          <p className="lead sm">Have a project, idea, or opportunity in mind? Send a note and I'll get back to you.</p>
          <div className="socials">
            <a href={LINKS.github} target="_blank" rel="noreferrer"><Gh size={20} />GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Li />LinkedIn</a>
            <a href={`mailto:${LINKS.email}`}><Mail />Email</a>
          </div>
          <form onSubmit={send}>
            <label>Full name<input value={f.name} onChange={set("name")} /></label>
            <label>Email address<input type="email" value={f.email} onChange={set("email")} /></label>
            <label className="full">Subject<input value={f.subject} onChange={set("subject")} /></label>
            <label className="full">Message<textarea rows="5" value={f.message} onChange={set("message")} /></label>
            <button className="btn solid" type="submit">Open Email Draft <Send /></button>
          </form>
        </section>
      </main>
    </>
  );
}
