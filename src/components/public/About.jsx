import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function About() {
  return (
    <section id="research" className="section research-band" aria-labelledby="research-title">
      <div className="container research-grid">
        <div>
          <p className="section-kicker">Research &amp; publications</p>
          <p className="research-venue">ICICyTA 2026<br /><span>December 2026</span></p>
        </div>
        <div>
          <h2 id="research-title" className="display-title">Forecasting Indonesian mutual fund NAV</h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">For my thesis, I compared two neural networks with a simple forecast that carries the latest net asset value forward. I co-authored the paper with Deni Saepudin and I Wayan Palton Anuwiksa and presented it at ICICyTA.</p>
          <Link className="work-link" href="/projects/mutual-fund-nav-forecasting/">Research overview <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
