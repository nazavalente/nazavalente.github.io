import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="profile-hero" id="about" aria-labelledby="profile-name">
      <div className="container profile-grid">
        <div>
          <p className="profile-label"><span /> Aspiring Data &amp; AI Engineer</p>
          <h1 id="profile-name">Nazario Jose<br /><em>Valente da Cruz</em></h1>
          <p className="profile-intro">I study Informatics at Telkom University. I build backend systems and research how machine learning models forecast financial time series.</p>
          <div className="profile-actions">
            <Link href="/projects/">Explore projects <ArrowDownRight size={17} /></Link>
            <a href="https://www.linkedin.com/in/nazario-valente/">LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <figure className="profile-photo">
          <div className="portrait-frame">
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/nazario-portrait.jpeg`} alt="Nazario Jose Valente da Cruz" width={440} height={470} sizes="(max-width: 700px) 90vw, 336px" preload />
          </div>
          <figcaption><span>Timor-Leste</span><span>Telkom University</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
