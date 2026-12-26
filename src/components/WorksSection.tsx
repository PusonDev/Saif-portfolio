"use client";

import { useRef } from "react";
import { portfolioData } from "@/data/portfolioData";
import { LayerStage } from "@/films/LayerStage";
import { river } from "@/films/river";
import { Clock, Screen } from "@/films/Screen";
import { words } from "@/films/words";

/** Three frames for three kinds of work. The page draws the films itself (src/films), so they can be stopped and pulled. The real films of Saif are on Instagram. */
export function WorksSection() {
  const { instagramUrl, instagramHandle } = portfolioData.profile;
  const clock = useRef<Clock>({ t: 0 }).current;
  const out = (text: string) => <a href={instagramUrl} target="_blank" rel="noreferrer">{text}</a>;

  return (
    <section id="works" className="films">
      <header className="films-head">
        <h2>Wide, upright and in layers.</h2>
        <p>This page draws the three pieces while you look at them. Stop one, take its playhead and pull. The finished films are on Instagram: {out(instagramHandle)}</p>
      </header>

      <article className="film">
        <Screen film={words} name="A ball writes three words" />
        <div className="film-text">
          <h3>Moving type and product films</h3>
          <p>Product films and moving text, made in After Effects. The curves are set by hand.</p>
          <p className="film-tools">After Effects, UI motion, product walkthroughs</p>
          <p>{out("Watch a sequence on Instagram")}</p>
        </div>
      </article>

      <div className="films-pair">
        <article className="film is-tall">
          <Screen film={river} name="An evening on the river" clock={clock} />
          <div className="film-text">
            <h3>Short promotional reels</h3>
            <p>Upright films for Instagram Reels, Shorts and gaming channels. The first three seconds decide who stays, so this one asks for them.</p>
            <p className="film-tools">After Effects, 9:16</p>
            <p>{out("See the reels")}</p>
          </div>
        </article>

        <article className="film is-layers">
          <LayerStage clock={clock} />
          <div className="film-text">
            <h3>Logo reveals and layered artwork</h3>
            <p>Artboards from Illustrator and Photoshop come apart into clean layers, move in After Effects and leave through Media Encoder. Here the film of the river is taken apart: both show the same moment.</p>
            <p className="film-tools">Illustrator, Photoshop, After Effects</p>
            <p>{out("See the artwork")}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
