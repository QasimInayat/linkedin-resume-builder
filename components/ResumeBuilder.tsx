"use client";

import { useMemo, useState } from "react";
import type { ResumeProfile } from "@/lib/linkedin";

type Props = {
  profile: ResumeProfile | null;
};

type Experience = {
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  details: string;
};

type Education = {
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  current: boolean;
};

function formatDate(value: string) {
  if (!value) return "";
  const [year, month] = value.split("-");
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric"
  });
}

function formatDateRange(startDate: string, endDate: string, current: boolean) {
  const start = formatDate(startDate);
  const end = current ? "Present" : formatDate(endDate);
  if (!start && !end) return "";
  if (!start) return end;
  if (!end) return start;
  return `${start} – ${end}`;
}

export default function ResumeBuilder({ profile }: Props) {
  const [name, setName] = useState(profile?.name || "Your Name");
  const [email, setEmail] = useState(profile?.email || "you@example.com");
  const [headline, setHeadline] = useState(profile?.headline || "Product-focused software engineer");
  const [location, setLocation] = useState("City, Country");
  const [summary, setSummary] = useState(
    "Write a concise summary that connects your strengths, domain experience, and the kind of role you want next."
  );
  const [skills, setSkills] = useState("JavaScript, React, Next.js, APIs, Product Thinking");
  const [education, setEducation] = useState<Education[]>([
    {
      degree: "Degree or certification",
      institution: "Institution name",
      startDate: "2019-09",
      endDate: "2023-06",
      current: false
    }
  ]);
  const [experience, setExperience] = useState<Experience[]>([
    {
      role: "Current or recent role",
      company: "Company name",
      startDate: "2023-01",
      endDate: "",
      current: true,
      details: "Describe measurable impact, core responsibilities, and tools used."
    }
  ]);

  const skillList = useMemo(
    () =>
      skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    [skills]
  );

  function updateExperience(index: number, key: keyof Experience, value: string | boolean) {
    setExperience((items) =>
      items.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item))
    );
  }

  function updateEducation(index: number, key: keyof Education, value: string | boolean) {
    setEducation((items) =>
      items.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item))
    );
  }

  function addEducation() {
    setEducation((items) => [
      ...items,
      {
        degree: "Degree or certification",
        institution: "Institution name",
        startDate: "",
        endDate: "",
        current: false
      }
    ]);
  }

  function addExperience() {
    setExperience((items) => [
      ...items,
      {
        role: "Role title",
        company: "Company name",
        startDate: "",
        endDate: "",
        current: false,
        details: "Add your best outcome, metric, or responsibility."
      }
    ]);
  }

  return (
    <section className="workspace" aria-label="Resume builder">
      <form className="editor-panel">
        <div className="panel-heading">
          <p className="eyebrow">Editor</p>
          <h2>Profile details</h2>
        </div>

        <label>
          Full name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>

        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>

        <label>
          Headline
          <input value={headline} onChange={(event) => setHeadline(event.target.value)} />
        </label>

        <label>
          Location
          <input value={location} onChange={(event) => setLocation(event.target.value)} />
        </label>

        <label>
          Summary
          <textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={5} />
        </label>

        <label>
          Skills
          <textarea value={skills} onChange={(event) => setSkills(event.target.value)} rows={3} />
        </label>

        <div className="panel-heading compact">
          <p className="eyebrow">Education</p>
          <button className="secondary-button small" type="button" onClick={addEducation}>
            Add education
          </button>
        </div>

        {education.map((item, index) => (
          <fieldset className="experience-editor" key={`education-${index}`}>
            <input
              aria-label="Degree or certification"
              value={item.degree}
              onChange={(event) => updateEducation(index, "degree", event.target.value)}
            />
            <input
              aria-label="Institution"
              value={item.institution}
              onChange={(event) => updateEducation(index, "institution", event.target.value)}
            />
            <div className="date-row">
              <label className="date-label">
                Start
                <input
                  type="month"
                  value={item.startDate}
                  onChange={(event) => updateEducation(index, "startDate", event.target.value)}
                />
              </label>
              <label className="date-label">
                End
                <input
                  type="month"
                  value={item.endDate}
                  disabled={item.current}
                  onChange={(event) => updateEducation(index, "endDate", event.target.value)}
                />
              </label>
              <label className="present-label">
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(event) => updateEducation(index, "current", event.target.checked)}
                />
                Present
              </label>
            </div>
          </fieldset>
        ))}

        <div className="panel-heading compact">
          <p className="eyebrow">Experience</p>
          <button className="secondary-button small" type="button" onClick={addExperience}>
            Add role
          </button>
        </div>

        {experience.map((item, index) => (
          <fieldset className="experience-editor" key={`experience-${index}`}>
            <input
              aria-label="Role title"
              value={item.role}
              onChange={(event) => updateExperience(index, "role", event.target.value)}
            />
            <input
              aria-label="Company"
              value={item.company}
              onChange={(event) => updateExperience(index, "company", event.target.value)}
            />
            <div className="date-row">
              <label className="date-label">
                Start
                <input
                  type="month"
                  value={item.startDate}
                  onChange={(event) => updateExperience(index, "startDate", event.target.value)}
                />
              </label>
              <label className="date-label">
                End
                <input
                  type="month"
                  value={item.endDate}
                  disabled={item.current}
                  onChange={(event) => updateExperience(index, "endDate", event.target.value)}
                />
              </label>
              <label className="present-label">
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(event) => updateExperience(index, "current", event.target.checked)}
                />
                Present
              </label>
            </div>
            <textarea
              aria-label="Details"
              value={item.details}
              onChange={(event) => updateExperience(index, "details", event.target.value)}
              rows={3}
            />
          </fieldset>
        ))}
      </form>

      <div className="preview-column">
      <div className="preview-toolbar">
        <button className="primary-button" type="button" onClick={() => window.print()}>
          Download PDF
        </button>
      </div>

      <article className="resume-preview" aria-label="Resume preview">
        <header className="resume-header">
          {profile?.picture ? (
            <div
              aria-hidden="true"
              className="profile-photo"
              style={{ backgroundImage: `url("${profile.picture}")` }}
            />
          ) : (
            <div className="avatar">{name.slice(0, 1)}</div>
          )}
          <div>
            <h2>{name}</h2>
            <p>{headline}</p>
            <span>
              {email} | {location}
            </span>
          </div>
        </header>

        <section>
          <h3>Summary</h3>
          <p>{summary}</p>
        </section>

        <section>
          <h3>Skills</h3>
          <div className="skill-list">
            {skillList.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section>
          <h3>Experience</h3>
          {experience.map((item, index) => (
            <div className="resume-item" key={`exp-${index}`}>
              <div>
                <strong>{item.role}</strong>
                <span>{formatDateRange(item.startDate, item.endDate, item.current)}</span>
              </div>
              <p>{item.company}</p>
              <p>{item.details}</p>
            </div>
          ))}
        </section>

        <section>
          <h3>Education</h3>
          {education.map((item, index) => (
            <div className="resume-item" key={`edu-${index}`}>
              <div>
                <strong>{item.degree}</strong>
                <span>{formatDateRange(item.startDate, item.endDate, item.current)}</span>
              </div>
              <p>{item.institution}</p>
            </div>
          ))}
        </section>
      </article>
      </div>
    </section>
  );
}
