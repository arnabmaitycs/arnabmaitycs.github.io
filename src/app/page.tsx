import Image from "next/image";
import TopBar from "@/components/TopBar";
import Ridges from "@/components/Ridges";
import { Pipeline, ProjectVisual } from "@/components/Figures";
import {
  activities,
  education,
  marquee,
  profile,
  projects,
  publication,
  roles,
  skills,
} from "@/content/site";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const pad = (n: number) => String(n).padStart(2, "0");

function SectionHead({ kicker, title, count }: { kicker: string; title: string; count?: number }) {
  return (
    <div className="sec-head">
      <div>
        <p className="kicker">{kicker}</p>
        <h2 className="display">{title}</h2>
      </div>
      {count !== undefined && <span className="count">({pad(count)})</span>}
    </div>
  );
}

export default function Home() {
  const [first, last] = profile.name.toUpperCase().split(" ");
  const [user, domain] = profile.email.split("@");

  return (
    <>
      <TopBar />

      {/* ===== hero ===== */}
      <section className="hero" aria-label="Introduction">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker kicker-accent up d0">Research engineer · Howrah, India</p>
            <h1 className="display hero-name">
              <span className="line"><span className="up d1">{first}</span></span>
              <span className="line"><span className="up d2">{last}<em>.</em></span></span>
            </h1>
            <p className="tagline up d3">{profile.tagline}</p>
            <p className="hero-lede up d3">{profile.lede}</p>
            <div className="cta up d4">
              <a className="btn btn-accent" href="#work">See my work <span aria-hidden="true">↓</span></a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Email me</a>
              <a className="btn btn-ghost" href={profile.linkedin} {...ext}>LinkedIn ↗</a>
            </div>
          </div>

          <div className="hero-photo up d2">
            <div className="photo-stack">
              <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={420} height={525} priority />
            </div>
          </div>
        </div>

        <div className="marquee" aria-label="Highlights">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                {marquee.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <main>
        {/* ===== research ===== */}
        <section id="research" className="section">
          <div className="wrap">
            <SectionHead kicker="Research" title="Published work" />
            <article className="spot">
              <div className="spot-text">
                <div className="chips">
                  <span className="chip chip-accent">{publication.status}</span>
                  <span className="chip chip-line">{publication.venueShort}</span>
                </div>
                <h3 className="spot-title">{publication.title}</h3>
                <p className="spot-authors">
                  <b>{publication.self}</b>, {publication.coauthors}
                </p>
                <p className="spot-venue">
                  {publication.venueLong} · {publication.where}
                </p>
                <p className="spot-summary">{publication.summary}</p>
                <Pipeline />
                <div className="spot-links">
                  {publication.links.map((l, i) => (
                    <a key={l.href} className={`btn ${i === 0 ? "btn-accent" : "btn-ghost"}`} href={l.href} {...ext}>
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="spot-art">
                <Ridges id="spot-ridges" className="spot-ridges" />
                <span className="spot-caption">Ridge endings, circled the way a minutiae extractor marks them</span>
              </div>
            </article>
          </div>
        </section>

        {/* ===== work ===== */}
        <section id="work" className="section">
          <div className="wrap">
            <SectionHead kicker="Selected work" title="Things I've built" count={projects.length} />
            <div className="work">
              {projects.map((p, i) => (
                <article key={p.repo} className={`card card-${p.visual}`}>
                  <div className="card-vis">
                    <ProjectVisual kind={p.visual} />
                    <span className="card-num">{pad(i + 1)}</span>
                  </div>
                  <div className="card-body">
                    <div className="card-top">
                      <h3>
                        <a href={p.repo} {...ext} className="card-link">
                          {p.name}
                        </a>
                      </h3>
                      <span className="arrow" aria-hidden="true">↗</span>
                    </div>
                    {p.subtitle && <p className="card-sub">{p.subtitle}</p>}
                    <p className="card-desc">{p.description}</p>
                    <ul className="tags">
                      <li className="tag-year">{p.year}</li>
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="more">
              More on GitHub:{" "}
              <a href={profile.github} {...ext}>
                github.com/{profile.githubHandle} ↗
              </a>
            </p>
          </div>
        </section>

        {/* ===== experience ===== */}
        <section id="experience" className="section section-tint">
          <div className="wrap">
            <SectionHead kicker="Experience" title="Where I've worked" />
            <div className="xp">
              {roles.map((r) => (
                <article key={r.title} className="xp-item">
                  <div className="xp-when">{r.when}</div>
                  <div>
                    <h3>{r.title}</h3>
                    <p className="xp-org">{r.org}</p>
                    {r.note && <p className="xp-note">{r.note}</p>}
                    <ul>
                      {r.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-grid">
              <div>
                <p className="kicker">Toolkit</p>
                <div className="skills">
                  {skills.map((s) => (
                    <div key={s.label} className="skill">
                      <h4>{s.label}</h4>
                      <ul className="pills">
                        {s.value.split(", ").map((v) => (
                          <li key={v}>{v}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="kicker">Education</p>
                <ul className="edu">
                  {[...education, ...activities].map((e) => (
                    <li key={e.title}>
                      <span className="edu-when">{e.when}</span>
                      <h4>{e.title}</h4>
                      <p>
                        {e.detail}
                        {e.aside && <span className="edu-aside"> · {e.aside}</span>}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== contact ===== */}
        <section id="contact" className="contact">
          <div className="wrap">
            <p className="kicker kicker-accent">Contact</p>
            <h2 className="display contact-title">Get in touch</h2>
            <a className="contact-mail" href={`mailto:${profile.email}`}>
              {user}
              <wbr />@{domain}
            </a>
            <div className="cta">
              <a className="btn btn-accent" href={`mailto:${profile.email}`}>Send an email</a>
              <a className="btn btn-ghost" href={profile.linkedin} {...ext}>LinkedIn ↗</a>
              <a className="btn btn-ghost" href={profile.github} {...ext}>GitHub ↗</a>
              <a className="btn btn-ghost" href={profile.arxiv} {...ext}>arXiv ↗</a>
              <a className="btn btn-ghost" href={profile.cv} {...ext}>CV (PDF) ↗</a>
            </div>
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
