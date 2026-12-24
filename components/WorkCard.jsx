import Image from "next/image";
import { MapPin } from "lucide-react";

const WorkCard = ({
  work,
  priority = false,
  sizes = "(min-width: 1200px) 25vw, (min-width: 640px) 50vw, 100vw",
}) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[25px] border border-border bg-card transition-colors hover:border-primary/40">
      <div className="relative h-[190px] w-full overflow-hidden bg-muted">
        <Image
          src={work.image}
          alt={work.imageAlt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-foreground backdrop-blur-sm">
          {work.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 flex items-center gap-x-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-primary">
          <MapPin size={12} aria-hidden="true" />
          {work.location}
        </p>
        <h3 className="mb-2 text-lg font-semibold leading-snug">
          {work.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {work.description}
        </p>
      </div>
    </article>
  );
};

export default WorkCard;
