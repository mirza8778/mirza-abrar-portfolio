/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ExperienceYears } from "@/components/ExperienceYears";
import { capabilities } from "@/data/capabilities";
import { profile } from "@/data/profile";
import { technologyGroups } from "@/data/technology";
import "./home.css";

const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons";
const logos: Record<string, string> = {
  "Google Cloud Platform": "googlecloud", "Amazon Web Services": "amazonwebservices",
  "Microsoft Azure": "azure", "Kubernetes / GKE": "kubernetes", "Amazon EKS": "amazonwebservices",
  Docker: "docker", Terraform: "terraform", Ansible: "ansible", Datadog: "datadog",
  Grafana: "grafana", Prometheus: "prometheus", "GitLab CI/CD": "gitlab", Git: "git",
  "Shell Scripting": "bash", "Python Automation": "python", MySQL: "mysql", Linux: "linux",
  RedHat: "redhat", CentOS: "centos", Ubuntu: "ubuntu", Windows: "windows11",
  Jira: "jira", Confluence: "confluence",
  GCP: "googlecloud", AWS: "amazonwebservices", Azure: "azure", GKE: "kubernetes",
  Kubernetes: "kubernetes",
};

function Logo({ name }: { name: string }) {
  const id = logos[name];
  if (!id) return <span className="hp-logo" aria-hidden>{name.slice(0, 2)}</span>;
  const file = id === "amazonwebservices" ? "original-wordmark" : "original";
  return <span className="hp-logo"><img src={`${base}/${id}/${id}-${file}.svg`} alt="" loading="lazy" /></span>;
}

export function HomePage() {
  return (
    <div className="hp">
      <header className="hp-hero">
        <p className="hp-role">DevSecOps and Cloud Operations</p>
        <h1>{profile.name}</h1>
        <p>I keep cloud infrastructure reliable, secure and running, with <ExperienceYears /> years of experience.</p>
        <Link href="/contact" className="hp-button">Contact me</Link>
      </header>

      <section>
        <h2>What I do</h2>
        {capabilities.map((c) => (
          <article key={c.number} className="hp-row">
            <div className="hp-art">{c.tags.filter((t) => logos[t]).slice(0, 3).map((t) => <Logo key={t} name={t} />)}
              {!c.tags.some((t) => logos[t]) && <b>{c.tags[0]}</b>}</div>
            <div className="hp-text">
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <small>{c.tags.join(", ")}</small>
            </div>
          </article>
        ))}
      </section>

      <section>
        <h2>Technology skills</h2>
        <div className="hp-groups">
          {technologyGroups.map((g) => (
            <div key={g.number} className="hp-group">
              <h3>{g.title}</h3>
              <ul>{g.technologies.map((t) => <li key={t}><Logo name={t} />{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="hp-cta">
        <h2>Let’s work together</h2>
        <a href={`mailto:${profile.email}`} className="hp-button">Email me</a>
      </footer>
    </div>
  );
}
