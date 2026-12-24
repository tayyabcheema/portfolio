import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowUpRight } from "lucide-react";
import WorkCard from "./WorkCard";
import { fieldWork } from "@/lib/data";

const Work = () => {
  return (
    <section className="relative mb-16 xl:mb-32">
      <div className="container mx-auto">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Field work</p>
            <h2 className="section-title mb-4">On-site &amp; QA work</h2>
            <p className="max-w-xl text-lg font-light leading-relaxed text-muted-foreground">
              Recent deployments, installs and testing projects across Romania
              — from retail store openings to network operator testing.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="w-max border-border bg-transparent hover:bg-accent hover:text-accent-foreground"
          >
            <Link href="/projects">
              See all work <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {fieldWork.map((work, index) => (
            <WorkCard key={work.title} work={work} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
