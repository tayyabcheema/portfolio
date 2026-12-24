import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PhoneCall, Send } from "lucide-react";
import { profile } from "@/lib/data";

const Cta = () => {
  return (
    <section className="border-y border-border/70 bg-tertiary py-20 dark:bg-secondary/40">
      <div className="container mx-auto">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="eyebrow mb-4">Let&apos;s work together</p>
          <h2 className="h2 mb-4 text-balance">
            Need dependable IT support for your team or site?
          </h2>
          <p className="mb-8 text-lg font-light leading-relaxed text-muted-foreground">
            Available for onsite support, deployments and device testing in
            Bucharest and across Europe.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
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
              <a href={`tel:${profile.phoneHref}`}>
                <PhoneCall size={18} aria-hidden="true" /> {profile.phone}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
