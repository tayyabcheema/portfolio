import Form from "@/components/Form";
import { MailIcon, MapPin, PhoneCall } from "lucide-react";
import { profile } from "@/lib/data";

const contactDetails = [
  {
    icon: MailIcon,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: null,
  },
  {
    icon: PhoneCall,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
  },
];

const Contact = () => {
  return (
    <section>
      <div className="container mx-auto">
        {/* text and illustration */}
        <div className="mb-10 grid gap-10 pt-12 xl:mb-24 xl:grid-cols-2">
          {/* text */}
          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-center justify-center gap-x-4 text-primary sm:justify-start">
              <span className="h-[2px] w-[30px] bg-primary" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em]">
                Open to opportunities
              </span>
            </div>
            <h1 className="mb-8 text-balance text-center text-4xl font-bold leading-[1.05] tracking-tight sm:text-left sm:text-6xl xl:text-7xl">
              Let&apos;s work together.
            </h1>
            <p className="subtitle mx-auto max-w-[460px] text-center sm:mx-0 sm:text-left">
              I&apos;m available for IT support roles, onsite freelance work,
              deployments and mobile device testing. Tell me what you need and
              I&apos;ll get back to you.
            </p>
          </div>
          {/* illustrations */}
          <div
            className="hidden w-full rounded-[25px] bg-contact_illustration_light bg-contain bg-top bg-no-repeat dark:bg-contact_illustration_dark xl:flex xl:min-h-[420px]"
            role="presentation"
          />
        </div>

        {/* info text and form */}
        <div className="mb-24 grid gap-12 xl:mb-32 xl:grid-cols-2">
          {/* info text */}
          <div className="flex flex-col gap-y-6 text-base xl:text-lg">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <div key={detail.label} className="flex items-start gap-x-4">
                  <span
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {detail.label}
                    </div>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="font-medium transition-colors hover:text-primary"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <div className="font-medium">{detail.value}</div>
                    )}
                  </div>
                </div>
              );
            })}
            <p className="mt-2 max-w-sm text-base font-light leading-relaxed text-muted-foreground">
              Based in Bucharest, Romania and available for onsite and remote
              work across Europe. Usually replies within one working day.
            </p>
          </div>
          <Form />
        </div>
      </div>
    </section>
  );
};

export default Contact;
