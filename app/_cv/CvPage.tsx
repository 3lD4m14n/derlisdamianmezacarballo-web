import Link from "next/link";
import { CONTENT, formatPeriod } from "@/content";
import type { Locale } from "@/content/types";
import { hanken, plexMono } from "@/lib/fonts";
import { LangSwitch } from "../LangSwitch";
import { PrintButton } from "./PrintButton";
import styles from "./cv.module.css";

export function CvPage({ locale }: { locale: Locale }) {
  const content = CONTENT[locale];
  const { profile, experience, skills, ui } = content;

  return (
    <div className={`${styles.page} ${hanken.variable} ${plexMono.variable}`}>
      <div className={styles.toolbar}>
        <Link href={`${content.base}/`}>{ui.cv.back}</Link>
        <div className={styles.toolbarEnd}>
          <LangSwitch
            current={locale}
            label={ui.languageLabel}
            links={{ es: `${CONTENT.es.base}/cv/`, en: `${CONTENT.en.base}/cv/` }}
            className={styles.lang}
          />
          <PrintButton label={ui.cv.print} />
        </div>
      </div>

      <article className={styles.sheet}>
        <header className={styles.header}>
          <h1>{profile.fullName}</h1>
          <p className={styles.role}>{profile.role}</p>
          <ul className={styles.contact}>
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.linkedin}>{profile.linkedinLabel}</a>
            </li>
          </ul>
        </header>

        <section className={styles.section}>
          <h2>{ui.cv.profile}</h2>
          <p>
            {profile.pitch} {profile.summary} {profile.about}
          </p>
          <p className={styles.tenure}>{profile.tenure}.</p>
        </section>

        <section className={styles.section}>
          <h2>{ui.cv.experience}</h2>
          {experience.map((job) => (
            <div key={job.id} className={styles.job}>
              <div className={styles.jobHead}>
                <h3>
                  {job.role} <span>· {job.company}</span>
                </h3>
                <p>{formatPeriod(job.start, job.end, content)}</p>
              </div>
              <p className={styles.jobContext}>{job.context}</p>
              <ul>
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className={styles.jobStack}>
                <span>{ui.cv.stack}:</span> {job.stack.join(", ")}
              </p>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2>{ui.cv.skills}</h2>
          <dl className={styles.skills}>
            {skills.map((group) => (
              <div key={group.id}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section}>
          <h2>{ui.cv.education}</h2>
          <p>
            {profile.education.degree}, {profile.education.school} ({profile.education.status}).
          </p>
          <p>{profile.languages.map((language) => `${language.name}: ${language.level}`).join(" · ")}.</p>
        </section>

        <footer className={styles.updated}>
          {ui.cv.updated}: {profile.updated}
        </footer>
      </article>
    </div>
  );
}
