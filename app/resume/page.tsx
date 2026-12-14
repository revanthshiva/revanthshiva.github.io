import type { Metadata } from "next";
import { profile, experience, capabilities, skills, skillGroups, education, languages } from "@/app/data";
import PrintButton from "@/components/PrintButton";
import s from "./resume.module.css";

export const metadata: Metadata = {
  title: "Revanth Shiva — Resume",
  description: "Resume of Revanth Shiva, full-stack developer & IT manager.",
};

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const homeHref = `${base}/`;

// Written for applicant tracking systems (ATS): spells out key terms in full and
// as acronyms, and names the stack recruiters filter on.
const summary =
  "Full Stack Developer and IT Manager with nearly 5 years of software and web development experience, including 3+ years building internal business software and running IT for an engineering company in Australia and New Zealand. Builds React and Vue.js frontends, REST APIs in Laravel (PHP), Node.js and Python, works with MySQL and PostgreSQL databases, and builds AI tools built on Large Language Models (LLMs), including Retrieval-Augmented Generation (RAG) and natural-language-to-SQL agents. Also manages Linux servers, cybersecurity, Google Workspace and Microsoft 365. 1,000+ commits shipped across 10 products.";

// Keep the resume to the jobs and projects that matter most.
const jobs = experience.filter((e) => e.resume !== false);
const resumeProjects = [
  "Prime",
  "Operations & finance platform",
  "Natural-language data assistant",
  "QuickBooks integration",
  "Civil site inspection software",
];
const selectedProjects = resumeProjects.map((t) => capabilities.find((c) => c.title === t)!);
const otherProjects = capabilities.filter((c) => !resumeProjects.includes(c.title));

export default function ResumePage() {
  return (
    <main className={s.page}>
      <div className={s.toolbar}>
        <a href={homeHref} className={s.back} data-scroll-instant>
          ← Back to portfolio
        </a>
        <PrintButton className={s.print} />
      </div>

      <article className={s.sheet}>
        <header className={s.head}>
          <h1 className={s.name}>{profile.name}</h1>
          <p className={s.role}>Full Stack Developer | IT Manager</p>
          <p className={s.contact}>
            {profile.city} | <a href="tel:+917010538733">+91 70105 38733</a> |{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a> |{" "}
            <a href="https://www.linkedin.com/in/revanthshiva/">linkedin.com/in/revanthshiva</a> |{" "}
            <a href="https://revanthshiva.github.io">revanthshiva.github.io</a>
          </p>
        </header>

        <section className={s.block}>
          <h2 className={s.h2}>Summary</h2>
          <p className={s.summary}>{summary}</p>
        </section>

        <section className={s.block}>
          <h2 className={s.h2}>Skills</h2>
          <dl className={s.skills}>
            {skills.map((row, i) => (
              <div key={skillGroups[i]} className={s.skillRow}>
                <dt>{skillGroups[i]}:</dt>
                <dd>{row.join(", ")}</dd>
              </div>
            ))}
            <div className={s.skillRow}>
              <dt>Languages:</dt>
              <dd>{languages}</dd>
            </div>
          </dl>
        </section>

        <section className={s.block}>
          <h2 className={s.h2}>Experience</h2>
          {jobs.map((e) =>
            e.roles.length > 1 ? (
              // Several roles at one company: each role gets its own title line and bullets.
              e.roles.map((r) => (
                <div key={`${e.org}-${r.role}`} className={s.job}>
                  <p className={s.jobTop}>
                    <span className={s.roleName}>{r.role}</span>
                    <span className={s.when}>{r.when}</span>
                  </p>
                  <p className={s.where}>
                    {e.org}, {e.where.replace(" · ", ", ")} ({e.type})
                  </p>
                  {r.points && r.points.length > 0 && (
                    <ul className={s.points}>
                      {r.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))
            ) : (
              <div key={e.org} className={s.job}>
                <p className={s.jobTop}>
                  <span className={s.roleName}>{e.roles[0].role}</span>
                  <span className={s.when}>{e.when}</span>
                </p>
                <p className={s.where}>
                  {e.org}, {e.where.replace(" · ", ", ")} ({e.type})
                </p>
                {e.points.length > 0 && (
                  <ul className={s.points}>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          )}
        </section>

        <section className={s.block}>
          <h2 className={s.h2}>Projects</h2>
          <ul className={s.projects}>
            {selectedProjects.map((c) => (
              <li key={c.title} className={s.project}>
                <p className={s.projectHead}>
                  <span className={s.projectTitle}>{c.title}</span>
                  <span className={s.projectStack}> | {c.stack.join(", ")}</span>
                </p>
                {c.resumePoints ? (
                  <ul className={s.points}>
                    {c.resumePoints.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={s.projectSummary}>{c.summary}</p>
                )}
              </li>
            ))}
          </ul>
          {otherProjects.length > 0 && (
            <p className={s.other}>
              <span className={s.projectTitle}>Other projects: </span>
              {otherProjects.map((c) => c.title).join(", ")}. Details at revanthshiva.github.io.
            </p>
          )}
        </section>

        <section className={s.block}>
          <h2 className={s.h2}>Education</h2>
          <ul className={s.edu}>
            {education.map((ed) => (
              <li key={ed.title}>
                <p className={s.jobTop}>
                  <span>
                    <span className={s.eduTitle}>{ed.title}</span>, {ed.school}
                  </span>
                  <span className={s.when}>{ed.when}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

      </article>
    </main>
  );
}
