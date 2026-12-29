import Image from "next/image";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Credentials, Research } from "@/components/Library";
import { Impact } from "@/components/Impact";
import { PageMotion, ProjectDeck } from "@/components/PageMotion";
import { Skills } from "@/components/Skills";
import { SortingLab } from "@/components/SortingLab";
import { InterviewExample } from "@/components/Examples";
import { ArrowDown, ArrowUpRight, Download, Plus } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { FaAppStore } from "react-icons/fa6";
import {
  Navigation,
  Location,
  Portrait,
  KitrexGallery,
} from "@/components/Controls";
import {
  PERSONAL,
  SOCIAL_LINKS,
  EXPERIENCE,
  PROJECTS,
  COMPETITIVE_PROGRAMMING,
} from "@/data/resume";

function Socials() {
  return (
    <div className="socials">
      <a href={SOCIAL_LINKS.github} aria-label="GitHub">
        <FaGithub aria-hidden="true" />
      </a>
      <a href={SOCIAL_LINKS.linkedin} aria-label="LinkedIn">
        <FaLinkedinIn aria-hidden="true" />
      </a>
      <a href={SOCIAL_LINKS.leetcode} aria-label="LeetCode">
        <SiLeetcode aria-hidden="true" />
      </a>
    </div>
  );
}

function Opening() {
  return (
    <section className="opening wrap" id="home">
      <Navigation />
      <div className="hero">
        <div className="intro">
          <div className="role">
            <i />
            Software Engineer
          </div>
          <h1 aria-label="Manish Bharath">
            <span className="name-line">
              <span>Manish</span>
            </span>
            <span className="name-line">
              <span>
                Bharath<span className="period">.</span>
              </span>
            </span>
          </h1>
          <p>
            I built evaluation tools for Edge Copilot during my internship at{" "}
            <strong>
              <i className="ms" />
              Microsoft
            </strong>
            , where I now have a full‑time offer.
          </p>
          <div className="actions">
            <a className="pill" href="#work">
              View work <ArrowDown />
            </a>
            <a className="resume" href={PERSONAL.resumeFile} download>
              Résumé <Download size={18} />
            </a>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="base">
        <Socials />
        <a
          href="#work"
          className="down-link"
          aria-label="Scroll to selected work"
        >
          <i />
          <i />
          <i />
          <i />
          <i />
        </a>
        <Location />
      </div>
    </section>
  );
}

function Work() {
  const [kitrex, lamp, prep] = PROJECTS;
  return (
    <section id="work" className="dark">
      <div className="wrap block">
        <div className="section-heading">
          <h2 data-scene="">Selected work</h2>
          <nav className="project-links" aria-label="Projects">
            <a href="#kitrex">Kitrex</a>
            <a href="#applylamp">ApplyLamp</a>
            <a href="#prep2pro">Prep2Pro</a>
          </nav>
        </div>
        <ProjectDeck>
          <article id="kitrex" data-scene="">
            <div className="project-card">
              <div className="project-body">
                <KitrexGallery />
                <div>
                  <h3>{kitrex.name}</h3>
                  <p>
                    Kitrex lets photographers rent cameras and lenses from other
                    owners.
                  </p>
                  <p>
                    I built the booking system for 500+ buyers and sellers. It
                    checks availability in real time so two people can’t reserve
                    the same gear for the same dates.
                  </p>
                  <small>{kitrex.tech.join(" · ")}</small>
                  <div className="store-links">
                    <a
                      className="under"
                      href={kitrex.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Google Play <ArrowUpRight />
                    </a>
                    <a
                      className="under"
                      href={kitrex.appStoreLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaAppStore aria-hidden="true" /> App Store{" "}
                      <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article id="applylamp" data-scene="">
            <div className="project-card">
              <div className="project-body reverse">
                <Image
                  className="shot"
                  src="/assets/applylamp.png"
                  alt="ApplyLamp dashboard showing sent applications as lanterns, with fictional data"
                  width={1280}
                  height={800}
                  sizes="(max-width: 740px) 100vw, 50vw"
                />
                <div>
                  <h3>{lamp.name}</h3>
                  <p>
                    ApplyLamp looks for openings while I’m away, writes a resume
                    and letter for the ones that fit, and fills in the forms.
                  </p>
                  <p>
                    It sends nothing until sending is turned on, and it asks me
                    anything it can’t answer from my own facts.
                  </p>
                  <small>{lamp.tech.join(" · ")}</small>
                  <a className="under" href={lamp.github}>
                    View on GitHub <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article id="prep2pro" data-scene="">
            <div className="project-card">
              <div className="project-body">
                <InterviewExample />
                <div>
                  <h3>{prep.name}</h3>
                  <p>
                    I co-built a voice interview simulator. It remembers what
                    you said and uses that context to choose the next question.
                  </p>
                  <p>
                    Try either sample answer to see how the follow-up changes.
                  </p>
                  <small>{prep.tech.join(" · ")}</small>
                  <a className="under" href={prep.github}>
                    View on GitHub <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </ProjectDeck>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <div className="splash" aria-hidden="true">
        <div className="brand">
          <b>M</b>
          <b>B</b>
          <span>.</span>
        </div>
      </div>
      <PageMotion />
      <Opening />
      <Work />
      <section id="experience" className="wrap block">
        <h2 data-scene="">Experience</h2>
        {EXPERIENCE.map((job) => (
          <details data-scene="" key={job.id} open={job.id === "microsoft"}>
            <summary>
              <b>{job.company}</b>
              <div>{job.role}</div>
              <small>{job.period}</small>
              <Plus />
            </summary>
            <div className="job-body">
              <Impact company={job.id} />
              <ul>
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </section>
      <Skills />
      <About />
      <section id="coding" className="dark">
        <div className="wrap block">
          <h2 data-scene="">Competitive coding</h2>
          <SortingLab />
          {COMPETITIVE_PROGRAMMING.map((site) => (
            <a
              data-scene=""
              className="record"
              key={site.platform}
              href={site.link}
            >
              <b>{site.platform}</b>
              <div>
                {site.rank} · {site.rating}
              </div>
              <small>{site.solved} solved</small>
              <ArrowUpRight />
            </a>
          ))}
          <p>Global rank 365 in round one of TCS CodeVita 2024.</p>
        </div>
      </section>
      <Research />
      <Credentials />
      <Contact>
        <Socials />
      </Contact>
    </main>
  );
}
