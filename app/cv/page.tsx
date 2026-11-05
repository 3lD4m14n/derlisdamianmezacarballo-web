import type { Metadata } from "next";
import Link from "next/link";
import { experience, formatPeriod, profile, skills } from "@/content/profile";
import { hanken, plexMono } from "@/lib/fonts";
import { PrintButton } from "./PrintButton";
import styles from "./cv.module.css";

export const metadata: Metadata = { title: "CV" };

export default function CvPage() {
  return (
    <div className={`${styles.page} ${hanken.variable} ${plexMono.variable}`}>
      <div className={styles.toolbar}>
        <Link href="/">← Volver</Link>
        <PrintButton />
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
          <h2>Perfil</h2>
          <p>
            {profile.pitch} {profile.summary} {profile.about}
          </p>
          <p className={styles.tenure}>{profile.tenure}.</p>
        </section>

        <section className={styles.section}>
          <h2>Experiencia</h2>
          {experience.map((job) => (
            <div key={job.id} className={styles.job}>
              <div className={styles.jobHead}>
                <h3>
                  {job.role} <span>· {job.company}</span>
                </h3>
                <p>{formatPeriod(job.start, job.end)}</p>
              </div>
              <p className={styles.jobContext}>{job.context}</p>
              <ul>
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2>Conocimiento</h2>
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
          <h2>Formación e idiomas</h2>
          <p>
            {profile.education.degree}, {profile.education.school} ({profile.education.status}).
          </p>
          <p>{profile.languages.map((language) => `${language.name}: ${language.level}`).join(" · ")}.</p>
        </section>
      </article>
    </div>
  );
}
