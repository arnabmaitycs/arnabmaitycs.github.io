import Image from "next/image";
import type { ReactNode } from "react";
import TopBar from "@/components/TopBar";
import PrintLoupe from "@/components/PrintLoupe";
import { ProjectVisual } from "@/components/Figures";
import {
  activities,
  education,
  facts,
  profile,
  projects,
  publication,
  roles,
  skills,
} from "@/content/site";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Section heading with a short factual note on the right. */
function Head({ title, note }: { title: string; note?: ReactNode }) {
  return (
    <header className="head">
      <h2>{title}</h2>
      {note && <p className="head-note">{note}</p>}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <TopBar />

      {/* ===== hero ===== */}
      <section className="hero" aria-labelledby="name">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1 id="name">{profile.name}</h1>
            <p className="thesis">{profile.thesis}</p>
            <p className="intro">{profile.intro}</p>
            <p className="hero-links">
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.linkedin} {...ext}>LinkedIn</a>
              <a href={profile.github} {...ext}>GitHub</a>
              <a href={profile.arxiv} {...ext}>arXiv</a>
            </p>
          </div>
          <PrintLoupe />
        </div>
        <div className="wrap">
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main>
        {/* ===== about ===== */}
        <section id="about" className="section">
          <div className="wrap">
            <Head title="About" note={profile.location} />
            <div className="about">
              <figure className="portrait">
                <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={360} height={450} />
              </figure>
              <div className="bio">
                {profile.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <dl className="bio-facts">
                  <div>
                    <dt>Interests</dt>
                    <dd>{profile.interests}</dd>
                  </div>
                  <div>
                    <dt>Studying</dt>
                    <dd>{education[0].title}, {education[0].when}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ===== research ===== */}
        <section id="research" className="section">
          <div className="wrap">
            <Head title="Research" note={`${publication.status} at ${publication.venueShort}`} />
            <div className="paper">
              <div>
                <h3 className="paper-title">{publication.title}</h3>
                <p className="paper-authors">
                  <b>{publication.self}</b>, {publication.coauthors}
                </p>
                <p className="paper-venue">
                  {publication.venueLong}, {publication.where}
                </p>
                <p className="paper-summary">{publication.summary}</p>
                <p className="paper-links">
                  {publication.links.map((l) => (
                    <a key={l.href} href={l.href} {...ext}>
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>
              <div className="method">
                <p className="method-label">How it works</p>
                <ol>
                  {publication.method.map((m) => (
                    <li key={m.step}>
                      <h4>{m.step}</h4>
                      <p>{m.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ===== projects ===== */}
        <section id="projects" className="section section-alt">
          <div className="wrap">
            <Head
              title="Projects"
              note={
                <a href={profile.github} {...ext}>
                  github.com/{profile.githubHandle}
                </a>
              }
            />
            <div className="projects">
              {projects.map((p) => (
                <article key={p.repo} className={`project project-${p.visual}`}>
                  <div className="project-vis">
                    <ProjectVisual kind={p.visual} />
                  </div>
                  <div className="project-text">
                    <p className="project-meta">
                      <span>{p.year}</span>
                      <a href={p.repo} {...ext}>
                        Source on GitHub
                      </a>
                    </p>
                    <h3>{p.name}</h3>
                    {p.subtitle && <p className="project-sub">{p.subtitle}</p>}
                    <p className="project-desc">{p.description}</p>
                    <p className="project-stack">
                      <span>Built with</span> {p.stack.join(", ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== experience ===== */}
        <section id="experience" className="section">
          <div className="wrap">
            <Head title="Experience" />
            <div className="timeline">
              {roles.map((r) => (
                <article key={r.title} className="row">
                  <p className="row-when">{r.when}</p>
                  <div>
                    <h3>{r.title}</h3>
                    <p className="row-org">{r.org}</p>
                    {r.note && <p className="row-note">{r.note}</p>}
                    <ul>
                      {r.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="lower">
              <div>
                <h3 className="sub">Education</h3>
                <div className="timeline">
                  {[...education, ...activities].map((e) => (
                    <article key={e.title} className="row row-tight">
                      <p className="row-when">{e.when}</p>
                      <div>
                        <h4>{e.title}</h4>
                        <p className="row-org">
                          {e.detail}
                          {e.aside && <span className="row-aside"> · {e.aside}</span>}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="sub">Tools</h3>
                <dl className="tools">
                  {skills.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ===== contact ===== */}
        <section id="contact" className="contact">
          <div className="wrap contact-grid">
            <div>
              <h2>Contact</h2>
              <p>For research collaboration or engineering roles, email is the quickest way to reach me.</p>
              <a className="contact-mail" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <ul className="contact-links">
              <li><a href={profile.linkedin} {...ext}>LinkedIn <span>linkedin.com/in/arnabmaity6781</span></a></li>
              <li><a href={profile.github} {...ext}>GitHub <span>github.com/{profile.githubHandle}</span></a></li>
              <li><a href={profile.arxiv} {...ext}>arXiv <span>2511.08119</span></a></li>
              <li><a href={profile.cv} {...ext}>CV <span>PDF, 2 pages</span></a></li>
            </ul>
          </div>
          <footer className="wrap footer">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>{profile.location}</span>
          </footer>
        </section>
      </main>
    </>
  );
}
