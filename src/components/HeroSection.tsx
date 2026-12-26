"use client";

import React, { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";

const SUITE = ["After Effects", "Illustrator", "Photoshop", "Media Encoder", "Instagram Reels", "YouTube Shorts"];

/** The opening. The name comes in with the curve of the laboratory, the lines of a title-safe area are drawn around the portrait. */
export function HeroSection() {
  const { profile } = portfolioData, [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { window.location.href = `mailto:${profile.email}`; } };
  return (
    <section className="opening">
      <div className="opening-text">
        <h1>{["MD Saifuddin,", "motion designer", "in Dhaka."].map((l, i) => <span key={l}><b style={{ "--i": i } as React.CSSProperties}>{l}</b>{" "}</span>)}</h1>
        <p>I make motion graphics, moving type and product films in After Effects for software companies, gaming brands and people who publish video.</p>
        <div className="opening-doors">
          <a className="go" href={profile.instagramUrl} target="_blank" rel="noreferrer">Watch the reels</a>
          <a href={profile.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          <button type="button" onClick={copy}><span aria-live="polite">{copied ? "Email copied" : "Copy my email"}</span></button>
          <a href={profile.resumePdfUrl} download="MD-SAIFUDDIN-Resume.pdf">CV as PDF</a>
        </div>
      </div>
      <figure className="frame">
        <Image src={profile.avatar} alt={`${profile.fullName}, motion designer`} width={1024} height={768} priority sizes="(max-width: 1000px) 100vw, 620px" />
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M20 15H380V285H20Z" /><path pathLength="1" d="M40 30H360V270H40Z" /><path pathLength="1" d="M200 15V37M200 285V263M20 150H36M380 150H364M190 150H210M200 140V160" /></svg>
        <figcaption>Free for new projects, in {profile.location.replace(", Bangladesh", "")}</figcaption>
      </figure>
      <ul className="suite" aria-label="What I work with">{SUITE.map((s) => <li key={s}>{s}</li>)}</ul>
    </section>
  );
}
