import React from "react";

/** Four kinds of work as four layers of one composition: a name, a bar on the time line and what is in it. */
const LAYERS = [
  { name: "Product films", text: "Tours through a new feature, previews of a dashboard and interfaces that move the way they will in the real product.", with: "After Effects, UI motion", for: "Software launches", from: 0, long: 62 },
  { name: "Moving type", text: "Titles, captions and brand reveals. Every word has a weight, and the curve shows it.", with: "After Effects, Illustrator", for: "Brands", from: 18, long: 54 },
  { name: "Reels", text: "Upright and wide openers for gaming creators, digital brands and busy feeds.", with: "After Effects, Photoshop", for: "Creators", from: 34, long: 40 },
  { name: "Clean artwork", text: "Layers prepared in Illustrator and Photoshop, exported as ProRes or MP4, with a tidy After Effects project that somebody else can open.", with: "Illustrator, Media Encoder", for: "Teams that go on with it", from: 52, long: 48 },
];

export function ServicesSection() {
  return (
    <section id="services" className="films">
      <header className="films-head">
        <h2>Four layers of work.</h2>
        <p>Everything is made in After Effects, Illustrator and Photoshop and leaves through Media Encoder. Many films need all four.</p>
      </header>
      <ul className="tracks">
        {LAYERS.map((l) => (
          <li key={l.name} style={{ "--from": `${l.from}%`, "--long": `${l.long}%` } as React.CSSProperties}>
            <h3>{l.name}</h3>
            <div><p>{l.text}</p><p className="film-tools">{l.for}. {l.with}</p></div>
            <i aria-hidden="true"><u /><u /></i>
          </li>
        ))}
      </ul>
    </section>
  );
}
