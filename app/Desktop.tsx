"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { experience, formatDuration, formatPeriod, metrics, monthIndex, profile, projects, skills } from "@/content/profile";
import styles from "./macchiato.module.css";

const WORKSPACES = [
  { id: "inicio", label: "inicio", title: "fastfetch" },
  { id: "experiencia", label: "experiencia", title: "lazygit ~/carrera" },
  { id: "proyectos", label: "proyectos", title: "yazi ~/proyectos" },
  { id: "stack", label: "stack", title: "tree ~/stack" },
  { id: "contacto", label: "contacto", title: "aerc" },
];

// Terminal-style "DM" drawn as pixels: box-drawing glyphs depend on each visitor's fonts.
const LOGO_ROWS = [
  "####...#...#",
  "#...#..##.##",
  "#...#..#.#.#",
  "#...#..#.#.#",
  "#...#..#...#",
  "#...#..#...#",
  "####...#...#",
];
const LOGO_CELLS = LOGO_ROWS.flatMap((row, y) =>
  [...row].flatMap((cell, x) => (cell === "#" ? [{ x, y }] : [])),
);

function FetchLogo() {
  return (
    <svg className={styles.logo} viewBox="0 0 12.4 7.4" aria-hidden="true">
      <defs>
        <linearGradient id="logo-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ed8796" />
          <stop offset="0.55" stopColor="#ee99a0" />
          <stop offset="1" stopColor="#f5a97f" />
        </linearGradient>
      </defs>
      <g fill="#494d64">
        {LOGO_CELLS.map(({ x, y }) => (
          <rect key={`s${x}-${y}`} x={x + 0.35} y={y + 0.35} width="1.02" height="1.02" />
        ))}
      </g>
      <g fill="url(#logo-fill)">
        {/* A single path so the gradient spans the whole mark rather than each pixel. */}
        <path d={LOGO_CELLS.map(({ x, y }) => `M${x} ${y}h1.02v1.02h-1.02z`).join("")} />
      </g>
    </svg>
  );
}

const ACCENT_BLOCKS = ["red", "maroon", "peach", "yellow", "green", "teal", "blue", "mauve"];

/* ---------- External stores: URL hash and wall clock ---------- */

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readWorkspaceIndex() {
  const index = WORKSPACES.findIndex((ws) => `#${ws.id}` === window.location.hash);
  return index === -1 ? 0 : index;
}

function subscribeClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(timer);
}

const clockFormat = new Intl.DateTimeFormat("es-PY", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "America/Asuncion",
});

function readClock() {
  return clockFormat.format(new Date());
}

/* ---------- Window chrome ---------- */

function Win({
  title,
  className = "",
  primary = false,
  children,
}: {
  title: string;
  className?: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`${styles.win} ${className}`} data-primary={primary || undefined} aria-label={title}>
      <header className={styles.winTitle}>{title}</header>
      <div className={styles.winBody} tabIndex={0}>
        {children}
      </div>
    </section>
  );
}

/* ---------- Workspaces ---------- */

function WorkspaceHome({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className={`${styles.layout} ${styles.layoutHome}`}>
      <Win title="fastfetch" primary className={styles.areaFetch}>
        <div className={styles.fetch}>
          <FetchLogo />
          <div className={styles.fetchInfo}>
            <h1 className={styles.fetchName}>
              <span>derlis</span>@<span>meza</span>
            </h1>
            <p className={styles.fetchRule} aria-hidden="true">
              ───────────────
            </p>
            <dl className={styles.kv}>
              <div>
                <dt>Nombre</dt>
                <dd>{profile.fullName}</dd>
              </div>
              <div>
                <dt>Rol</dt>
                <dd>{profile.role}</dd>
              </div>
              <div>
                <dt>Host</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Uptime</dt>
                <dd>{profile.tenure}</dd>
              </div>
              <div>
                <dt>Modo</dt>
                <dd>{profile.remoteShort}</dd>
              </div>
              <div>
                <dt>Idiomas</dt>
                <dd>{profile.languages.map((l) => `${l.name} (${l.level})`).join(", ")}</dd>
              </div>
              <div>
                <dt>Formación</dt>
                <dd>
                  {profile.education.degree}, UNA ({profile.education.status})
                </dd>
              </div>
            </dl>
            <div className={styles.blocks} aria-hidden="true">
              {ACCENT_BLOCKS.map((color) => (
                <span key={color} style={{ background: `var(--${color})` }} />
              ))}
            </div>
          </div>
        </div>
      </Win>

      <Win title="nvim perfil.md" className={styles.areaBio}>
        <div className={styles.editor}>
          <p className={styles.mdHeading}># {profile.pitch}</p>
          <p>{profile.summary}</p>
          <p>{profile.about}</p>
          <p className={styles.mdLinks}>
            <button type="button" onClick={() => onOpen("experiencia")}>
              [ver experiencia]
            </button>{" "}
            <button type="button" onClick={() => onOpen("proyectos")}>
              [ver proyectos]
            </button>{" "}
            <Link href="/cv/">[abrir cv]</Link>
          </p>
        </div>
      </Win>

      <Win title="métricas" className={styles.areaStats}>
        <ul className={styles.stats}>
          {metrics.map((metric, index) => (
            <li key={metric.id} style={{ "--accent": `var(--${["red", "peach", "mauve", "green"][index]})` } as React.CSSProperties}>
              <p className={styles.statValue}>
                {metric.value} <small>{metric.unit}</small>
              </p>
              <p className={styles.statLabel}>{metric.label}</p>
              <p className={styles.statNote}>{metric.note}</p>
            </li>
          ))}
        </ul>
      </Win>
    </div>
  );
}

function WorkspaceExperience({ nowMonth }: { nowMonth: number }) {
  const [selectedId, setSelectedId] = useState(experience[0].id);
  const job = experience.find((entry) => entry.id === selectedId) ?? experience[0];

  return (
    <div className={`${styles.layout} ${styles.layoutSplit}`}>
      <Win title="lazygit · ramas" primary>
        <ul className={styles.branches}>
          {experience.map((entry) => {
            const end = entry.end ? monthIndex(entry.end) : nowMonth;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  aria-pressed={entry.id === selectedId}
                  onClick={() => setSelectedId(entry.id)}
                >
                  <span className={styles.branchDot} data-current={entry.end === null} aria-hidden="true" />
                  <span>
                    <span className={styles.branchName}>{entry.company}</span>
                    <span className={styles.branchMeta}>
                      {formatPeriod(entry.start, entry.end)} · {formatDuration(end - monthIndex(entry.start))}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Win>

      <Win title={`git show ${job.id}`}>
        <div className={styles.diff}>
          <h2>{job.role}</h2>
          <p className={styles.diffMeta}>
            {job.company} · {job.place} · {formatPeriod(job.start, job.end)}
          </p>
          <p className={styles.diffContext}>{job.context}</p>
          <ul className={styles.diffLines}>
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <ul className={styles.pills}>
            {job.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </Win>
    </div>
  );
}

function WorkspaceProjects() {
  return (
    <div className={`${styles.layout} ${styles.layoutProjects}`}>
      {projects.map((project, index) => (
        <Win key={project.id} title={`~/proyectos/${project.id}`} primary={index === 0}>
          <div className={styles.projectCard}>
            <p className={styles.projectClient}>{project.client}</p>
            <h2>{project.title}</h2>
            <p>{project.built}</p>
            <p className={styles.projectResult}>{project.result}</p>
            <ul className={styles.pills}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </Win>
      ))}
    </div>
  );
}

function WorkspaceStack() {
  return (
    <div className={`${styles.layout} ${styles.layoutStack}`}>
      {skills.map((group, index) => (
        <Win key={group.id} title={group.id} primary={index === 0}>
          <div className={styles.tree}>
            <h2>{group.label}/</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Win>
      ))}
    </div>
  );
}

function WorkspaceContact() {
  return (
    <div className={styles.layoutFloat}>
      <Win title="aerc · nuevo mensaje" primary className={styles.floating}>
        <div className={styles.mail}>
          <dl className={styles.mailHead}>
            <div>
              <dt>Para</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  {profile.linkedinLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt>Adjunto</dt>
              <dd>
                <Link href="/cv/">cv-derlis-meza</Link>
              </dd>
            </div>
          </dl>
          <p className={styles.mailHeadline}>Hablemos.</p>
          <p className={styles.mailBody}>
            {profile.location} · {profile.remote}.
          </p>
          <a className={styles.mailSend} href={`mailto:${profile.email}`}>
            Enviar correo
          </a>
        </div>
      </Win>
    </div>
  );
}

/* ---------- Desktop ---------- */

export function Desktop({ nowMonth }: { nowMonth: number }) {
  const active = useSyncExternalStore(subscribeHash, readWorkspaceIndex, () => 0);
  const clock = useSyncExternalStore(subscribeClock, readClock, () => "--:--");

  function open(id: string) {
    window.location.hash = id;
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const index = Number(event.key) - 1;
      if (index >= 0 && index < WORKSPACES.length) window.location.hash = WORKSPACES[index].id;
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const workspaces = [
    <WorkspaceHome key="inicio" onOpen={open} />,
    <WorkspaceExperience key="experiencia" nowMonth={nowMonth} />,
    <WorkspaceProjects key="proyectos" />,
    <WorkspaceStack key="stack" />,
    <WorkspaceContact key="contacto" />,
  ];

  return (
    <div className={styles.desktop}>
      <nav className={styles.bar} aria-label="Workspaces">
        <ol className={styles.workspaces}>
          {WORKSPACES.map((ws, index) => (
            <li key={ws.id}>
              <a href={`#${ws.id}`} aria-current={index === active ? "page" : undefined}>
                <kbd>{index + 1}</kbd>
                <span>{ws.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className={styles.barTitle} aria-hidden="true">
          {WORKSPACES[active].title}
        </p>
        <ul className={styles.modules} aria-hidden="true">
          <li style={{ color: "var(--green)" }}>remoto: on</li>
          <li style={{ color: "var(--peach)" }}>uptime {formatDuration(nowMonth - monthIndex("2021-05"))}</li>
          <li style={{ color: "var(--mauve)" }}>PY {clock}</li>
        </ul>
      </nav>

      <div className={styles.viewport}>
        <main className={styles.track} style={{ "--active": active } as React.CSSProperties}>
          {workspaces.map((workspace, index) => (
            <div key={WORKSPACES[index].id} className={styles.workspace} inert={index !== active}>
              {workspace}
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
