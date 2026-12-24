"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProjectCard from "@/components/ProjectCard";
import WorkCard from "@/components/WorkCard";
import { devProjects, fieldWork } from "@/lib/data";

const categories = [
  "all projects",
  ...new Set(devProjects.map((project) => project.category)),
];

const Projects = () => {
  const [category, setCategory] = useState("all projects");

  const filteredProjects =
    category === "all projects"
      ? devProjects
      : devProjects.filter((project) => project.category === category);

  return (
    <section className="pb-16 pt-12 xl:pb-24">
      <div className="container mx-auto">
        <div className="mb-14 text-center">
          <p className="eyebrow mb-3">Work log</p>
          <h1 className="section-title mx-auto mb-5">Work &amp; projects</h1>
          <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">
            On-site IT deployments, mobile QA testing and the web applications
            I&apos;ve built along the way.
          </p>
        </div>

        {/* Field work */}
        <div className="mb-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="h3 mb-2">On-site &amp; QA</h2>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                Deployments, decommissions and device testing across Romania.
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {fieldWork.length} entries
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {fieldWork.map((work, index) => (
              <WorkCard
                key={work.title}
                work={work}
                priority={index < 2}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ))}
          </div>
        </div>

        {/* Development projects */}
        <div>
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-3">Development</p>
            <h2 className="h3 mb-3">Web development projects</h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Over three years of building full-stack applications with React,
              Next.js, Node.js and NestJS — a few of the projects I&apos;m
              proud of.
            </p>
          </div>

          <Tabs value={category} onValueChange={setCategory} className="mb-16">
            <TabsList className="mb-10 grid h-auto w-full grid-cols-2 gap-1 p-1 sm:grid-cols-4 md:border dark:border-none lg:max-w-[640px]">
              {categories.map((item) => (
                <TabsTrigger
                  key={item}
                  value={item}
                  className="w-full capitalize"
                >
                  {item}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
