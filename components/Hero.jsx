import Link from "next/link";
import { Button } from "./ui/button";
import { Download, Send, MapPin } from "lucide-react";

import {
  RiBriefcase4Fill,
  RiShieldCheckFill,
  RiTerminalBoxFill,
} from "react-icons/ri";

// Components
import DevImg from "./DevImg";
import Badge from "./Badge";
import Socials from "./Socials";
import { hero, profile } from "@/lib/data";

const statIcons = {
  briefcase: <RiBriefcase4Fill />,
  certificate: <RiShieldCheckFill />,
  terminal: <RiTerminalBoxFill />,
};

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-hero bg-cover bg-bottom bg-no-repeat pb-14 pt-10 dark:bg-none xl:pb-20 xl:pt-12">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-10 xl:flex-row xl:justify-between xl:gap-8">
          {/* Text */}
          <div className="order-2 flex max-w-[560px] flex-col text-center xl:order-1 xl:text-left">
            <span className="mb-5 inline-flex w-max items-center gap-x-2 self-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-primary xl:self-start">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to IT support roles
            </span>

            <p className="eyebrow mb-3">{hero.eyebrow}</p>

            <h1 className="mb-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl sm:leading-[1.05]">
              {hero.title}
            </h1>

            <p className="subtitle mx-auto max-w-[540px] xl:mx-0">
              {hero.summary}
            </p>

            <div className="mx-auto mb-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row xl:mx-0">
              <Button asChild className="gap-x-2">
                <Link href="/contact">
                  Contact me <Send size={18} aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="gap-x-2 border-border bg-transparent hover:bg-accent hover:text-accent-foreground"
              >
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV <Download size={18} aria-hidden="true" />
                </a>
              </Button>
            </div>

            <Socials
              containerStyles="flex items-center justify-center gap-x-2 xl:justify-start"
              iconsStyles="text-[20px] text-muted-foreground hover:text-primary"
            />

            {/* Compact stats for smaller screens */}
            <div className="mt-9 grid w-full max-w-sm grid-cols-3 gap-3 self-center xl:hidden">
              {hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-card/70 p-3 text-center"
                >
                  <div className="text-2xl font-bold leading-none text-primary">
                    {stat.end}
                    {stat.suffix}
                  </div>
                  <div className="mt-1.5 font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative order-1 shrink-0 xl:order-2">
            <div
              className="absolute -right-2 -top-1 hidden h-[420px] w-[420px] bg-hero_shape2_light bg-no-repeat dark:bg-hero_shape2_dark xl:block"
              aria-hidden="true"
            />
            <div className="relative">
              <DevImg
                containerStyles="relative h-[280px] w-[280px] bg-hero_shape bg-bottom bg-no-repeat bg-contain sm:h-[350px] sm:w-[350px] xl:h-[430px] xl:w-[450px]"
                imgSrc="/hero/dev-1.png"
                imgStyles="object-contain object-bottom"
                alt="Portrait of Tayyab Cheema"
              />

              {/* Badges */}
              <div className="absolute -left-16 top-[16%] hidden xl:block">
                <Badge
                  icon={statIcons[hero.stats[0].icon]}
                  endCountNum={hero.stats[0].end}
                  endCountText={hero.stats[0].suffix}
                  badgeText={hero.stats[0].label}
                />
              </div>
              <div className="absolute -left-6 bottom-[3%] hidden xl:block">
                <Badge
                  icon={statIcons[hero.stats[1].icon]}
                  endCountNum={hero.stats[1].end}
                  endCountText={hero.stats[1].suffix}
                  badgeText={hero.stats[1].label}
                />
              </div>
              <div className="absolute -right-6 top-[56%] hidden xl:block">
                <Badge
                  icon={statIcons[hero.stats[2].icon]}
                  endCountNum={hero.stats[2].end}
                  endCountText={hero.stats[2].suffix}
                  badgeText={hero.stats[2].label}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 hidden items-center justify-center gap-x-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground xl:flex">
          <MapPin size={13} className="text-primary" aria-hidden="true" />
          {profile.location} · Onsite &amp; remote support
        </p>
      </div>
    </section>
  );
};

export default Hero;
