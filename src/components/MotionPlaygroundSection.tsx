import { CurveLab } from "@/films/CurveLab";

export function MotionPlaygroundSection() {
  return (
    <section id="playground" className="films">
      <header className="films-head">
        <h2>Bend the curve yourself.</h2>
        <p>A move is only as good as its curve. Take one of the two handles and pull: the words, the square and the dot follow you at once. The code below the curve works in every browser.</p>
      </header>
      <CurveLab />
    </section>
  );
}
