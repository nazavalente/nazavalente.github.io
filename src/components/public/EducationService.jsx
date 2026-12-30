const activities = [
  {
    date: "October 2026", title: "Logistics volunteer", organization: "ICoSEIT · Telkom University",
    detail: "Set up the venue and equipment, then operated the camera during the hybrid software engineering conference in Bandung."
  },
  {
    date: "April 2026", title: "Computational literacy workshop lead", organization: "Informatika untuk Masyarakat · SMA Negeri 1 Baleendah",
    detail: "Led a team of six Informatics students in a workshop for about 45 high-school students. Participants explored algorithms and ran Go programs on their phones.",
    link: "https://soc.telkomuniversity.ac.id/dari-smartphone-ke-coding-mahasiswa-telkom-university-kenalkan-literasi-komputasional-di-sma-negeri-1-baleendah/"
  }
];

export function EducationService() {
  return (
    <section className="section">
      <div className="container grid gap-10 md:grid-cols-[1fr_1.55fr]">
        <div>
          <p className="section-kicker">Education</p>
          <h2 className="display-title mt-3">Telkom University</h2>
          <p className="mt-4">Bachelor of Informatics</p>
          <p className="mt-1 text-sm text-slate-300">September 2023 · Expected graduation 2027</p>
        </div>
        <div>
          <h2 className="section-kicker">Leadership &amp; volunteering</h2>
          {activities.map((item) => (
            <article key={item.title} className="mt-5 border-t border-white/15 pt-5">
              <p className="text-xs text-blue-200">{item.date}</p>
              <h3 className="mt-1 font-serif text-2xl">{item.title}</h3>
              <p className="my-2 text-sm">{item.organization}</p>
              <p className="text-sm leading-6 text-slate-300">{item.detail}</p>
              {item.link && <a className="work-link" href={item.link}>University coverage ↗</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
