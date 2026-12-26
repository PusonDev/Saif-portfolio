import React from "react";
import { portfolioData } from "@/data/portfolioData";

const STEPS = [
  { title: "Listening", text: "I read the script and look at the rhythm, the colours and the letters you like, before a project file is opened.", get: "a sheet with the direction" },
  { title: "Drawing", text: "The artwork and the letters are built in Illustrator and Photoshop, in layers that stay sharp at every size.", get: "the layered artwork" },
  { title: "Moving", text: "The curves are set by hand in the graph editor of After Effects, with masks and a camera where they help.", get: "the first version of the film" },
  { title: "Finishing", text: "Pictures land on the words of the speaker, then the film leaves in 4K or 1080p.", get: "the masters and the project file" },
];
const PROMISES = ["Every curve is set by hand", "You get the After Effects project in tidy folders", "Upright 9:16 and wide 16:9, both made for their format", "You write to me and I answer, by WhatsApp or email"];

/** A ball jumps from step to step while somebody scrolls. */
export function ProcessSection() {
  const { instagramUrl, instagramHandle } = portfolioData.profile;
  return (
    <section id="process" className="films">
      <header className="films-head">
        <h2>Four jumps to the finished film.</h2>
        <p>After each one you hold something in your hands, and you can still say what should be different.</p>
      </header>
      <div className="beat">
        <svg viewBox="0 0 1200 150" aria-hidden="true"><path d="M-60 34Q-10 40 16 128Q166 -78 316 128Q466 -60 616 128Q766 -42 916 128Q1050 0 1190 128" /><circle r="14" /></svg>
        <ol>{STEPS.map((s, i) => <li key={s.title}><h3><b aria-hidden="true">{i + 1}</b> {s.title}</h3><p>{s.text}</p><p className="beat-get">You get {s.get}.</p></li>)}</ol>
      </div>
      <ul className="promises">{PROMISES.map((p) => <li key={p}>{p}</li>)}</ul>
      <dl className="life">
        <div><dt>Work</dt><dd><p><b>Freelance motion designer</b>, 2026 until now, <a href={instagramUrl} target="_blank" rel="noreferrer">{instagramHandle}</a></p><p>Interface films, moving type, logo reveals and transitions in After Effects. Promotional films and short stories for software, gaming brands and social media. The whole way from the idea and the vector artwork to the last render.</p></dd></div>
        <div><dt>School</dt><dd><p><b>British Council</b>, 2025, preparation for the IELTS test</p><p><b>Milestone College</b>, 2024, Higher Secondary Certificate</p></dd></div>
        <div><dt>Languages</dt><dd><p>Bangla is my first language. I work in English and speak Hindi and Urdu fluently.</p></dd></div>
        <div><dt>Good at</dt><dd><p>Finding ideas, keeping time and learning new things.</p></dd></div>
        <div><dt>Likes</dt><dd><p>Motion design, technology, games and films.</p></dd></div>
      </dl>
    </section>
  );
}
