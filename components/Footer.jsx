import { Mail, MapPin, Phone } from "lucide-react";
import Socials from "./Socials";
import { profile } from "@/lib/data";

const Footer = () => {
  return (
    <footer className="bg-secondary py-12 text-secondary-foreground">
      <div className="container mx-auto">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-lg font-semibold">{profile.name}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-secondary-foreground/60">
              {profile.role}
            </p>
          </div>

          <ul className="flex flex-col gap-y-2 text-sm text-secondary-foreground/80">
            <li className="flex items-center gap-x-2">
              <Mail size={15} className="text-primary" aria-hidden="true" />
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-primary"
              >
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-x-2">
              <Phone size={15} className="text-primary" aria-hidden="true" />
              <a
                href={`tel:${profile.phoneHref}`}
                className="transition-colors hover:text-primary"
              >
                {profile.phone}
              </a>
            </li>
            <li className="flex items-center gap-x-2">
              <MapPin size={15} className="text-primary" aria-hidden="true" />
              {profile.location}
            </li>
          </ul>

          <Socials
            containerStyles="flex items-center gap-x-2"
            iconsStyles="text-[20px] text-secondary-foreground/70 hover:text-primary"
          />
        </div>

        <div className="mt-10 border-t border-secondary-foreground/10 pt-6 text-sm text-secondary-foreground/60">
          Copyright &copy; {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
