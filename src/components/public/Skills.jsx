"use client";

import { useCollection } from "@/hooks/useCollection";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loading } from "@/components/ui/Loading";
import { seedSkills } from "@/data/seedPortfolioData";
import { isWebUrl } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Skills() {
  const { items, loading, error } = useCollection("skills");
  const visibleSkills = items.length > 0 ? items : seedSkills;
  const seen = new Set();
  const grouped = visibleSkills.reduce((acc, skill) => {
    if (seen.has(skill.name)) return acc;
    seen.add(skill.name);
    acc[skill.category] = [...(acc[skill.category] || []), skill];
    return acc;
  }, Object.create(null));
  const categories = Object.keys(grouped).sort((a, b) => Number(b === "Data and Machine Learning") - Number(a === "Data and Machine Learning"));
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader eyebrow="Skills" title="Technical toolkit" />
        {loading && !visibleSkills.length && <Loading />}
        {error && !visibleSkills.length && <EmptyState title="Could not load skills" description={error} />}
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <Card key={category}>
              <h3 className="text-xl font-semibold text-white">{category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {grouped[category].map((skill) => (
                  isWebUrl(skill.proofUrl) ? (
                    <a key={skill.id || `${skill.category}-${skill.name}`} href={skill.proofUrl} target="_blank" rel="noreferrer" className="rounded-full bg-blue-300/12 px-3 py-1.5 text-sm text-blue-100 transition hover:bg-blue-300/20">
                      {skill.name}
                    </a>
                  ) : (
                    <span key={skill.id || `${skill.category}-${skill.name}`} className="rounded-full bg-white/8 px-3 py-1.5 text-sm text-slate-200">{skill.name}</span>
                  )
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
