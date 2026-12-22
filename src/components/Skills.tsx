"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  Database,
  Network,
  Pause,
  Play,
  Shapes,
  Workflow,
} from "lucide-react";
import { TbBrandCSharp } from "react-icons/tb";
import {
  SiCplusplus,
  SiDotnet,
  SiExpress,
  SiFirebase,
  SiGithub,
  SiGraphql,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRemix,
  SiSequelize,
  SiSupabase,
  SiTypescript,
} from "react-icons/si";
import { PROJECTS, SKILLS, SKILL_EDGES, SKILL_NODES } from "@/data/resume";
import styles from "./Skills.module.css";

const groups = {
  languages: "Languages",
  frameworks: "Frameworks",
  tools: "Tools & platforms",
  databases: "Data & APIs",
  core: "Computer science",
} as const;

const icons = {
  "C/C++": SiCplusplus,
  "C#": TbBrandCSharp,
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  ".NET": SiDotnet,
  "Next.js": SiNextdotjs,
  "Express.js": SiExpress,
  RemixJS: SiRemix,
  "React Native": SiReact,
  "Git/GitHub": SiGithub,
  Postman: SiPostman,
  Linux: SiLinux,
  Firebase: SiFirebase,
  Supabase: SiSupabase,
  SQL: Database,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Sequelize: SiSequelize,
  TypeGraphQL: SiGraphql,
  DSA: Workflow,
  OOP: Shapes,
  "COA & OS": Cpu,
  "Gen-AI": BrainCircuit,
  "System Design": Network,
};

type Skill = (typeof SKILL_NODES)[number]["label"];

export function Skills() {
  const [skill, setSkill] = useState<Skill>("TypeScript");
  const [paused, setPaused] = useState(false);
  const map = useRef<HTMLDivElement>(null);
  const current = SKILL_NODES.find((node) => node.label === skill)!;
  const related = SKILL_NODES.filter(
    ({ id }) =>
      id !== current.id &&
      SKILL_EDGES.some(
        (edge) => edge.includes(current.id) && edge.includes(id),
      ),
  );
  const projects = PROJECTS.filter(({ tech }) => tech.includes(skill));
  const Icon = icons[skill];

  function select(label: Skill) {
    setSkill(label);
    const el = map.current!;
    if (el.getBoundingClientRect().top < -40) {
      el.scrollIntoView({ block: "center" });
    }
  }

  return (
    <section id="skills" className="dark" aria-labelledby="skills-title">
      <div className={`wrap block ${styles.layout}`}>
        <div>
          <h2 id="skills-title" data-scene="">
            Skills
          </h2>
          <p>Pick a skill to explore its connections.</p>
        </div>
        <div
          className={styles.figure}
          ref={map}
          tabIndex={-1}
          aria-label="Skill connections"
          role="group"
          data-scene=""
          data-paused={paused}
        >
          <button
            className={styles.pause}
            aria-label={paused ? "Resume animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
          <div className={styles.orbit} key={skill}>
            <svg viewBox="0 0 500 500" aria-hidden="true">
              <g fill="none" stroke="currentColor">
                <circle
                  cx="250"
                  cy="250"
                  r="242"
                  strokeDasharray="1 5.335"
                  strokeWidth="6"
                />
                <circle cx="250" cy="250" r="197" />
                <circle cx="250" cy="250" r="140" strokeDasharray="2 6" />
                <circle cx="250" cy="250" r="94" />
                {related.map(({ id }, i) => (
                  <g
                    key={id}
                    transform={`rotate(${(i * 360) / related.length} 250 250)`}
                  >
                    <path d="M250 250 Q315 155 250 53" />
                    <path
                      className={styles.pulse}
                      d="M250 250 Q315 155 250 53"
                      pathLength="100"
                      style={{ animationDelay: `-${i * 0.37}s` }}
                    />
                  </g>
                ))}
              </g>
              <g className={styles.spin} fill="var(--red)">
                <circle cx="110" cy="250" r="4" />
                <circle cx="250" cy="492" r="5" />
                <circle cx="344" cy="250" r="3" />
              </g>
            </svg>
            <div className={styles.sun}>
              <Icon aria-hidden="true" />
              {skill}
            </div>
            {related.map(({ id, label }, i) => {
              const Logo = icons[label];
              const angle = (i * 2 * Math.PI) / related.length;
              return (
                <button
                  key={id}
                  className={styles.node}
                  style={{
                    left: `${50 + 39.4 * Math.sin(angle)}%`,
                    top: `${50 - 39.4 * Math.cos(angle)}%`,
                    animationDelay: `${i * 55}ms`,
                  }}
                  onClick={() => {
                    select(label);
                    map.current?.focus({ preventScroll: true });
                  }}
                >
                  <Logo aria-hidden="true" />
                  <span
                    style={{
                      translate: `calc(${-Math.sin(angle)} * max(0px, 20px - 3cqw)) 0`,
                    }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className={styles.projects} aria-live="polite">
            <span className={styles.sr}>
              {skill}. Related skills include{" "}
              {related.map((n) => n.label).join(", ")}.
            </span>
            {projects.map(({ id, name }) => (
              <a key={id} href={id === "fsa" ? "#finance" : `#${id}`}>
                {name} <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
        <dl className={styles.list}>
          {Object.entries(SKILLS).map(([key, skills]) => (
            <div key={key}>
              <dt>{groups[key as keyof typeof groups]}</dt>
              <dd>
                {skills.map((label) => (
                  <button
                    key={label}
                    aria-pressed={label === skill}
                    onClick={() => select(label)}
                  >
                    {label}
                  </button>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
