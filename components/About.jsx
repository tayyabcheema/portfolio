import DevImg from "./DevImg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User2,
  Mail,
  HomeIcon,
  PhoneCall,
  GraduationCap,
  Briefcase,
  Languages,
  MonitorCheck,
  Network,
  Smartphone,
  Terminal,
  ClipboardCheck,
} from "lucide-react";
import {
  personalInfo,
  experience,
  education,
  skillGroups,
  languages,
} from "@/lib/data";

const infoIcons = {
  user: User2,
  role: Briefcase,
  phone: PhoneCall,
  mail: Mail,
  pin: HomeIcon,
  education: GraduationCap,
};

const skillIcons = {
  desktop: MonitorCheck,
  network: Network,
  qa: Smartphone,
  code: Terminal,
  checklist: ClipboardCheck,
};

const About = () => {
  return (
    <section id="about" className="pb-16 xl:py-24">
      <div className="container mx-auto">
        <div className="mb-10 text-center xl:mb-14 xl:text-left">
          <p className="eyebrow mb-3">Profile</p>
          <h2 className="section-title mx-auto xl:mx-0">About me</h2>
        </div>

        <div className="grid items-start gap-12 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-16">
          {/* Image */}
          <div className="relative mx-auto hidden w-full max-w-[440px] self-start xl:sticky xl:top-28 xl:block">
            <DevImg
              containerStyles="bg-about_shape_light dark:bg-about_shape_dark h-[440px] w-[440px] max-w-full bg-contain bg-center bg-no-repeat"
              imgSrc="/about/dev.png"
              imgStyles="object-contain object-center"
              alt="Tayyab Cheema"
            />
          </div>

          {/* Tabs */}
          <div className="min-w-0">
            <Tabs defaultValue="personal">
              <TabsList className="grid w-full grid-cols-3 rounded-[30px] p-1 xl:max-w-[520px] xl:border dark:border-none">
                <TabsTrigger
                  value="personal"
                  className="px-2 text-[13px] sm:px-3 sm:text-[15px]"
                >
                  Personal Info
                </TabsTrigger>
                <TabsTrigger
                  value="qualifications"
                  className="px-2 text-[13px] sm:px-3 sm:text-[15px]"
                >
                  Experience
                </TabsTrigger>
                <TabsTrigger
                  value="skills"
                  className="px-2 text-[13px] sm:px-3 sm:text-[15px]"
                >
                  Skills
                </TabsTrigger>
              </TabsList>

              <div className="mt-8 text-base xl:mt-10">
                {/* Personal */}
                <TabsContent value="personal">
                  <div className="text-center xl:text-left">
                    <h3 className="h3 mb-4 text-balance">
                      Hands-on IT support with a developer&apos;s eye for detail
                    </h3>
                    <p className="subtitle mx-auto max-w-xl xl:mx-0">
                      Based in Bucharest, I work on site and desk-side with end
                      users, hardware, networks and business equipment. I
                      diagnose problems methodically, document what I change and
                      follow client procedures from first call to handover.
                    </p>

                    <div className="mb-9 grid gap-4 sm:grid-cols-2">
                      {personalInfo.map((item) => {
                        const Icon = infoIcons[item.icon];
                        return (
                          <div
                            className="flex items-start gap-x-3 text-left"
                            key={item.label}
                          >
                            <span
                              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                              aria-hidden="true"
                            >
                              <Icon size={17} />
                            </span>
                            <div className="min-w-0">
                              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                                {item.label}
                              </div>
                              {item.href ? (
                                <a
                                  href={item.href}
                                  className="break-words text-[15px] font-medium transition-colors hover:text-primary"
                                >
                                  {item.value}
                                </a>
                              ) : (
                                <div className="text-[15px] font-medium">
                                  {item.value}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Languages */}
                    <div>
                      <div className="mb-3 flex items-center justify-center gap-x-2 text-muted-foreground xl:justify-start">
                        <Languages
                          size={16}
                          className="text-primary"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                          Languages
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-center gap-2 xl:justify-start">
                        {languages.map((language) => (
                          <span
                            key={language.name}
                            className="rounded-full border border-border bg-card px-3 py-1 text-sm"
                          >
                            <span className="font-medium">
                              {language.name}
                            </span>{" "}
                            <span className="text-muted-foreground">
                              · {language.level}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Qualifications */}
                <TabsContent value="qualifications">
                  <h3 className="h3 mb-8 text-center xl:text-left">
                    Experience &amp; education
                  </h3>

                  {/* Experience */}
                  <div className="mb-10">
                    <div className="mb-5 flex items-center justify-center gap-x-3 text-primary xl:justify-start">
                      <Briefcase size={20} aria-hidden="true" />
                      <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                        Experience
                      </h4>
                    </div>
                    <ol className="relative ml-1 space-y-6 border-l border-border pl-6">
                      {experience.map((item) => (
                        <li className="relative" key={`${item.role}-${item.company}`}>
                          <span
                            className="absolute -left-[29px] top-1.5 h-[9px] w-[9px] rounded-full border-2 border-primary bg-background"
                            aria-hidden="true"
                          />
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <h5 className="text-base font-semibold leading-snug">
                              {item.role}
                            </h5>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-primary">
                            {item.company}
                            {item.location && (
                              <span className="font-normal text-muted-foreground">
                                {" "}
                                · {item.location}
                              </span>
                            )}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {item.summary}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Education */}
                  <div>
                    <div className="mb-5 flex items-center justify-center gap-x-3 text-primary xl:justify-start">
                      <GraduationCap size={20} aria-hidden="true" />
                      <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                        Education
                      </h4>
                    </div>
                    <ol className="relative ml-1 space-y-6 border-l border-border pl-6">
                      {education.map((item) => (
                        <li
                          className="relative"
                          key={`${item.institution}-${item.qualification}`}
                        >
                          <span
                            className="absolute -left-[29px] top-1.5 h-[9px] w-[9px] rounded-full border-2 border-primary bg-background"
                            aria-hidden="true"
                          />
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <h5 className="text-base font-semibold leading-snug">
                              {item.institution}
                            </h5>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-primary">
                            {item.qualification}
                            {item.location && (
                              <span className="font-normal text-muted-foreground">
                                {" "}
                                · {item.location}
                              </span>
                            )}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </TabsContent>

                {/* Skills */}
                <TabsContent value="skills">
                  <h3 className="h3 mb-8 text-center xl:text-left">
                    Skills &amp; tools
                  </h3>
                  <div className="flex flex-col gap-y-7">
                    {skillGroups.map((group) => {
                      const Icon = skillIcons[group.icon];
                      return (
                        <div key={group.title}>
                          <div className="mb-3 flex items-center justify-center gap-x-2.5 xl:justify-start">
                            <Icon
                              size={16}
                              className="text-primary"
                              aria-hidden="true"
                            />
                            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                              {group.title}
                            </h4>
                          </div>
                          <ul className="flex flex-wrap justify-center gap-2 xl:justify-start">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
