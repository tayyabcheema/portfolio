import Link from "next/link";
import Image from "next/image";

import { Card, CardHeader } from "@/components/ui/card";
import { Github, Link2Icon } from "lucide-react";
import { Badge } from "./ui/badge";

const isUsableLink = (value) => Boolean(value) && value !== "/";

const ProjectCard = ({ project }) => {
  const hasLive = isUsableLink(project.link);
  const hasRepo = isUsableLink(project.github);

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden">
      <CardHeader className="p-0">
        {/* Image */}
        <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden bg-tertiary xl:bg-work_project_bg_light xl:bg-[110%] xl:bg-no-repeat dark:bg-secondary/40 xl:dark:bg-work_project_bg_dark">
          <Image
            className="absolute bottom-0 shadow-2xl"
            src={project.image}
            width={247}
            height={250}
            alt={`${project.name} project preview`}
            priority
          />
          {/* btn links */}
          {(hasLive || hasRepo) && (
            <div className="relative z-10 flex gap-x-4">
              {hasLive && (
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={project.link}
                  aria-label={`Open live site for ${project.name}`}
                  className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-secondary opacity-100 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:scale-0 xl:opacity-0 xl:group-hover:scale-100 xl:group-hover:opacity-100 xl:group-focus-within:scale-100 xl:group-focus-within:opacity-100"
                >
                  <Link2Icon
                    className="text-secondary-foreground"
                    aria-hidden="true"
                  />
                </Link>
              )}
              {hasRepo && (
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={project.github}
                  aria-label={`View ${project.name} source code on GitHub`}
                  className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-secondary opacity-100 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:scale-0 xl:opacity-0 xl:group-hover:scale-100 xl:group-hover:opacity-100 xl:group-focus-within:scale-100 xl:group-focus-within:opacity-100"
                >
                  <Github
                    className="text-secondary-foreground"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </div>
          )}
        </div>
      </CardHeader>
      <div className="flex flex-1 flex-col px-8 py-6">
        <Badge className="absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[0.14em]">
          {project.category}
        </Badge>
        <h3 className="h4 mb-1">{project.name}</h3>
        <p className="text-base leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </div>
    </Card>
  );
};

export default ProjectCard;
