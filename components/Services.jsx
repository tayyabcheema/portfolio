import { MonitorCheck, Network, ClipboardCheck, Smartphone } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { services } from "@/lib/data";

const iconMap = {
  monitor: MonitorCheck,
  network: Network,
  deploy: ClipboardCheck,
  qa: Smartphone,
};

const Services = () => {
  return (
    <section className="mb-16 xl:mb-32">
      <div className="container mx-auto">
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between xl:mb-20">
          <div>
            <p className="eyebrow mb-3">What I do</p>
            <h2 className="section-title">IT support, end to end</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-right">
            From a single desk to a full store fit-out, I keep the hardware,
            networks and devices your team depends on working.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card
                key={service.title}
                className="group relative flex h-full flex-col rounded-[25px] bg-card/60 pt-12 transition-colors hover:border-primary/40"
              >
                <div
                  className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background text-primary shadow-sm transition-colors group-hover:border-primary/40"
                  aria-hidden="true"
                >
                  <Icon size={26} strokeWidth={1.6} />
                </div>
                <CardContent className="flex flex-1 flex-col p-6">
                  <CardTitle className="mb-3 text-xl leading-snug">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
