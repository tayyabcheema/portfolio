import { Award, Languages, MapPin } from "lucide-react";
import { certifications, languages, profile } from "@/lib/data";

const Certifications = () => {
  return (
    <section className="mb-16 xl:mb-32">
      <div className="container mx-auto">
        <div className="mb-10 xl:mb-12">
          <p className="eyebrow mb-3">Credentials</p>
          <h2 className="section-title">Certifications &amp; languages</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Certifications */}
          <ul className="grid gap-3">
            {certifications.map((certification) => (
              <li
                key={certification.title}
                className="flex items-start gap-x-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <Award size={18} />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug">
                    {certification.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {certification.meta}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Languages */}
          <div className="flex h-full flex-col rounded-[25px] border border-border bg-card p-6">
            <div className="mb-3 flex items-center gap-x-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <Languages size={17} />
              </span>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Languages
              </h3>
            </div>
            <ul className="divide-y divide-border">
              {languages.map((language) => (
                <li
                  key={language.name}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <span className="font-medium">{language.name}</span>
                  <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {language.level}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-start gap-x-2 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              <MapPin
                size={15}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p>
                Based in {profile.location}. {profile.availability}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
