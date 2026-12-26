"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolioData";

const KIND = ["Product film", "Logo animation", "Moving type", "Gaming or promo reel", "Transitions"], FORMAT = ["Upright 9:16", "Wide 16:9", "Both"], TIME = ["48 hours", "1 to 2 weeks", "Every month"];
const FAQS = [
  { q: "Which programs do you use?", a: "Adobe After Effects, Illustrator, Photoshop and Media Encoder. That covers artwork, moving type, interface films, logo animations and reels." },
  { q: "How long does a film take?", a: "A moving-type film of 30 to 60 seconds takes 2 to 4 working days after we agree on the storyboard. When something has to go out at once, 48 hours are possible." },
  { q: "Do I get the project file?", a: "Yes. Every finished job comes with the After Effects project, the linked artwork and a list of the fonts." },
  { q: "In which formats do you export?", a: "1080p and 4K, as ProRes or as H.264 for the web, upright for Reels and Shorts and wide for websites and YouTube." },
];

/** The last panel before a render: what, which shape and how soon. Nothing is stored and nothing is sent from here, the words open in WhatsApp or in the mail program. */
export function ProjectInquirySection() {
  const { profile } = portfolioData, [kind, setKind] = useState(KIND[0]), [format, setFormat] = useState(FORMAT[2]), [time, setTime] = useState(TIME[1]), [name, setName] = useState(""), [contact, setContact] = useState(""), [note, setNote] = useState(""), [said, setSaid] = useState("");
  const text = `Hello Saif, I have a motion project.\nName: ${name.trim()}\nContact: ${contact.trim()}\nKind: ${kind}\nFormat: ${format}\nTime: ${time}\nNotes: ${note.trim() || "none"}`;
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const way = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (way === "mail") { window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Motion project: ${kind}`)}&body=${encodeURIComponent(text)}`; setSaid("Your mail program opens with the words. Press send there."); }
    else if (way === "copy") navigator.clipboard.writeText(text).then(() => setSaid("Copied. Paste it wherever you like to write to me."), () => setSaid("The browser did not allow copying."));
    else { window.open(`https://wa.me/8801876422288?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); setSaid("Your words are in WhatsApp now. Press send there, only then do I get them."); }
  };
  const row = (label: string, list: string[], value: string, set: (v: string) => void) => (
    <fieldset><legend>{label}</legend><div>{list.map((v) => <label key={v}><input type="radio" name={label} checked={v === value} onChange={() => set(v)} /><span>{v}</span></label>)}</div></fieldset>
  );
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

  return (
    <section id="contact" className="films">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="films-head">
        <h2>What shall we set in motion?</h2>
        <p>Choose, write two lines and send them with WhatsApp or email. I read them myself.</p>
      </header>
      <div className="render">
        <form onSubmit={send}>
          {row("What", KIND, kind, setKind)}
          {row("Shape", FORMAT, format, setFormat)}
          {row("Time", TIME, time, setTime)}
          <label className="render-field">Your name<input type="text" required minLength={2} maxLength={80} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="render-field">WhatsApp or email<input type="text" required minLength={3} maxLength={100} value={contact} onChange={(e) => setContact(e.target.value)} /></label>
          <label className="render-field is-wide">The length, films you like or what it is for<textarea rows={3} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <div className="opening-doors"><button type="submit" value="whatsapp" className="go">Send with WhatsApp</button><button type="submit" value="mail">Send by email</button><button type="submit" value="copy">Copy the words</button></div>
          <p role="status" className="render-said">{said}</p>
        </form>
        <div className="render-side">
          <ul>
            <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span>Phone and WhatsApp</span><a href={profile.whatsappUrl} target="_blank" rel="noreferrer">{profile.phone}</a></li>
            <li><span>Instagram</span><a href={profile.instagramUrl} target="_blank" rel="noreferrer">{profile.instagramHandle}</a></li>
            <li><span>CV</span><a href={profile.resumePdfUrl} download="MD-SAIFUDDIN-Resume.pdf">Download the PDF</a></li>
            <li><span>Where I am</span><b>{profile.location}</b></li>
          </ul>
          <div className="render-asked">{FAQS.map((f) => <details key={f.q} name="asked"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </div>
    </section>
  );
}
